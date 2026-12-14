import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock

from scripts.index_algolia import Algolia, PREFIX, SITE, records_for, sync


def html(url, extra='', body='<h1>Title &amp; examples</h1><p>Real <strong>content</strong>.</p>'):
    return f'<html><head><title>Fallback</title><link rel="canonical" href="{url}">{extra}</head><body><main>{body}</main></body></html>'


class SearchIndexTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.dist = Path(temp.name)
        (self.dist / 'sitemap-index.xml').write_text(
            f'<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>{SITE}/sitemap-0.xml</loc></sitemap></sitemapindex>',
            encoding='utf-8',
        )

    def write_site(self, pages):
        for path, content in pages.items():
            directory = self.dist / path.strip('/')
            directory.mkdir(exist_ok=True, parents=True)
            (directory / 'index.html').write_text(content, encoding='utf-8')
        urls = ''.join(f'<url><loc>{SITE}{path}</loc></url>' for path in pages if path != '/draft/')
        (self.dist / 'sitemap-0.xml').write_text(
            f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>', encoding='utf-8',
        )

    def test_only_canonical_indexable_sitemap_pages(self):
        self.write_site({
            '/': html(SITE + '/', body='<h1>Title &amp; examples</h1><p>Real <strong>content</strong>.</p><nav>Menu</nav><div hidden>Hidden</div><script>noise()</script>'),
            '/alias/': html(SITE + '/'),
            '/excluded/': html(SITE + '/excluded/', '<meta name="robots" content="noindex,follow">'),
            '/redirect/': html(SITE + '/redirect/', '<meta http-equiv="refresh" content="0; url=/">'),
            '/draft/': html(SITE + '/draft/'),
        })
        records, skipped = records_for(self.dist)
        self.assertEqual(skipped, 3)
        self.assertEqual(len(records), 1)
        self.assertEqual(records[0]['content'], 'Title & examples Real content.')
        self.assertEqual(records[0]['hierarchy']['lvl1'], 'Title & examples')
        self.assertEqual(records, records_for(self.dist)[0])

    def test_rejects_missing_homepage_and_invalid_shard(self):
        self.write_site({'/other/': html(SITE + '/other/')})
        with self.assertRaisesRegex(ValueError, 'homepage'):
            records_for(self.dist)
        index = self.dist / 'sitemap-index.xml'
        index.write_text(index.read_text().replace(SITE, 'https://other.invalid'), encoding='utf-8')
        with self.assertRaisesRegex(ValueError, 'shard URL'):
            records_for(self.dist)

    def test_only_managed_ids_are_deleted_after_upserts_publish(self):
        self.write_site({'/': html(SITE + '/')})
        records, _ = records_for(self.dist)
        stale = PREFIX + 'f' * 64
        current = records[0]['objectID']
        client = Algolia('testing-only', 'not-used')
        client.call = Mock(side_effect=[
            {'hits': [{'objectID': stale}, {'objectID': 'crawler'}, {'objectID': PREFIX + 'unmanaged'}], 'cursor': 'next'},
            {'hits': [{'objectID': current}]}, {'taskID': 123}, {'status': 'published'}, {'taskID': 124}, {'status': 'published'},
        ])
        self.assertEqual(sync(client, records), 1)
        self.assertEqual(client.call.call_args_list[1].args, ('/browse', {'cursor': 'next'}))
        self.assertEqual(client.call.call_args_list[2].args, ('/batch', {'requests': [{'action': 'updateObject', 'body': records[0]}]}))
        self.assertEqual(client.call.call_args_list[3].args, ('/task/123',))
        self.assertEqual(client.call.call_args_list[4].args, ('/batch', {'requests': [{'action': 'deleteObject', 'body': {'objectID': stale}}]}))

    def test_failed_upsert_stops_cleanup(self):
        client = Mock()
        client.managed_ids.return_value = {PREFIX + 'f' * 64}
        client.batch.side_effect = ValueError('rejected')
        with self.assertRaisesRegex(ValueError, 'rejected'):
            sync(client, [{'objectID': PREFIX + 'e' * 64}])
        self.assertEqual(client.batch.call_count, 1)


if __name__ == '__main__':
    unittest.main()
