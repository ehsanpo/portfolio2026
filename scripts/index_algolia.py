import argparse
import hashlib
import json
import os
import re
import sys
import time
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener

SITE = 'https://ehsan-pourhadi.com'
INDEX = 'portfolio1'
PREFIX = 'portfolio-build-v1:'
SITEMAP = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
SKIP = {'aside', 'button', 'footer', 'form', 'header', 'nav', 'noscript', 'script', 'style', 'svg', 'template'}
BLOCK = {'article', 'br', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'p', 'section', 'td'}
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}


def clean(text):
    return ' '.join(text.split())


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.canonicals = []
        self.excluded = False
        self.title = []
        self.heading = []
        self.body = []
        self.description = ''

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        parents = {entry[0] for entry in self.stack}
        if 'head' in parents and tag == 'link' and 'canonical' in (attrs.get('rel') or '').lower().split():
            self.canonicals.append(attrs.get('href'))
        if 'head' in parents and tag == 'meta':
            name = (attrs.get('name') or '').lower()
            value = attrs.get('content') or ''
            if name in {'robots', 'googlebot'} and re.search(r'\b(?:noindex|none)\b', value.lower()):
                self.excluded = True
            if (attrs.get('http-equiv') or '').lower().strip() == 'refresh':
                self.excluded = True
            if name == 'description':
                self.description = clean(value)
        hidden = bool(self.stack and self.stack[-1][1]) or tag in SKIP or 'hidden' in attrs or attrs.get('aria-hidden') == 'true'
        if 'main' in parents and tag in BLOCK and not hidden:
            self.body.append(' ')
        if tag not in VOID:
            self.stack.append((tag, hidden))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                if tag in BLOCK and not self.stack[i][1] and any(name == 'main' for name, _ in self.stack[:i]):
                    self.body.append(' ')
                del self.stack[i:]
                break

    def handle_data(self, text):
        if not self.stack or self.stack[-1][1]:
            return
        tags = {tag for tag, _ in self.stack}
        if 'title' in tags and 'head' in tags:
            self.title.append(text)
        if 'main' in tags:
            self.body.append(text)
            if 'h1' in tags:
                self.heading.append(text)


def sitemap_urls(dist):
    root = ET.parse(dist / 'sitemap-index.xml').getroot()
    if root.tag != SITEMAP + 'sitemapindex':
        raise ValueError('Unexpected sitemap index format')
    paths = [node.text for node in root.findall(f'{SITEMAP}sitemap/{SITEMAP}loc')]
    if not paths or len(paths) != len(set(paths)):
        raise ValueError('Missing or duplicate sitemap shards')
    urls = set()
    for loc in paths:
        if not loc or not re.fullmatch(re.escape(SITE) + r'/sitemap-[0-9]+\.xml', loc):
            raise ValueError('Unexpected sitemap shard URL')
        shard = ET.parse(dist / loc.rsplit('/', 1)[-1]).getroot()
        if shard.tag != SITEMAP + 'urlset':
            raise ValueError('Unexpected sitemap shard format')
        for entry in shard.findall(SITEMAP + 'url'):
            url = entry.findtext(SITEMAP + 'loc')
            if not url or url in urls:
                raise ValueError('Missing or duplicate sitemap page URL')
            urls.add(url)
    if SITE + '/' not in urls:
        raise ValueError('Sitemap does not contain the canonical homepage')
    return sorted(urls)


def records_for(dist):
    dist = dist.resolve()
    records = []
    skipped = 0
    for url in sitemap_urls(dist):
        path = urlsplit(url).path
        if not re.fullmatch(r'/(?:[A-Za-z0-9._~-]+/)*[A-Za-z0-9._~-]*', path) or any(p in {'.', '..'} for p in path.split('/')) or url != SITE + path:
            raise ValueError('Unsafe sitemap page URL')
        target = (dist / path.strip('/') / 'index.html').resolve(strict=True)
        if not target.is_relative_to(dist):
            raise ValueError('Sitemap page resolves outside the build output')
        page = Page()
        page.feed(target.read_text(encoding='utf-8'))
        page.close()
        if page.excluded or page.canonicals != [url]:
            skipped += 1
            continue
        heading = clean(''.join(page.heading))
        title = heading or clean(''.join(page.title))
        body = clean(''.join(page.body))
        if not title or not (body or page.description):
            raise ValueError(f'No searchable title or content at {path}')
        hierarchy = {'lvl0': 'Portfolio', 'lvl1': title[:250]}
        hierarchy.update({f'lvl{level}': None for level in range(2, 7)})
        content = ' '.join(part for part in (page.description, body) if part)[:1800]
        records.append({
            'objectID': PREFIX + hashlib.sha256(url.encode()).hexdigest(),
            'url': url, 'url_without_anchor': url, 'anchor': None, 'type': 'content',
            'hierarchy': hierarchy, 'content': content,
        })
    if not records or records[0]['url'] != SITE + '/':
        raise ValueError('Canonical homepage could not be indexed; refusing to publish')
    return records, skipped


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


class Algolia:
    def __init__(self, app, key):
        self.base = f'https://{app}.algolia.net/1/indexes/{INDEX}'
        self.headers = {'X-Algolia-Application-Id': app, 'X-Algolia-API-Key': key, 'Content-Type': 'application/json'}
        self.opener = build_opener(NoRedirect())

    def call(self, endpoint, data=None):
        body = None if data is None else json.dumps(data, ensure_ascii=False).encode('utf-8')
        request = Request(self.base + endpoint, data=body, headers=self.headers)
        try:
            with self.opener.open(request, timeout=15) as result:
                response = json.load(result)
        except HTTPError as error:
            raise ValueError(f'Algolia {endpoint.split("/")[1]} rejected the request (HTTP {error.code})') from None
        except (URLError, TimeoutError, ValueError):
            raise ValueError(f'Algolia {endpoint.split("/")[1]} failed or returned invalid JSON') from None
        if not isinstance(response, dict):
            raise ValueError('Unexpected Algolia response')
        return response

    def managed_ids(self):
        params = {'attributesToRetrieve': ['objectID'], 'hitsPerPage': 1000}
        cursors = set()
        owned = set()
        while True:
            response = self.call('/browse', params)
            hits = response.get('hits')
            if not isinstance(hits, list):
                raise ValueError('Unexpected Algolia browse response')
            for hit in hits:
                if not isinstance(hit, dict) or not isinstance(hit.get('objectID'), str):
                    raise ValueError('Algolia browse response is missing objectID')
                object_id = hit['objectID']
                if re.fullmatch(re.escape(PREFIX) + r'[0-9a-f]{64}', object_id):
                    owned.add(object_id)
            cursor = response.get('cursor')
            if cursor is None:
                return owned
            if not isinstance(cursor, str) or not cursor or cursor in cursors or len(cursors) >= 1000:
                raise ValueError('Invalid Algolia browse cursor')
            cursors.add(cursor)
            params = {'cursor': cursor}

    def batch(self, requests):
        for i in range(0, len(requests), 100):
            task = self.call('/batch', {'requests': requests[i:i + 100]}).get('taskID')
            if type(task) is not int or task < 0:
                raise ValueError('Algolia batch response is missing taskID')
            deadline = time.monotonic() + 60
            while True:
                status = self.call(f'/task/{task}').get('status')
                if status == 'published':
                    break
                if status != 'notPublished' or time.monotonic() >= deadline:
                    raise ValueError('Algolia batch did not publish before the deadline')
                time.sleep(0.5)


def sync(client, records):
    stale = client.managed_ids() - {record['objectID'] for record in records}
    client.batch([{'action': 'updateObject', 'body': record} for record in records])
    client.batch([{'action': 'deleteObject', 'body': {'objectID': object_id}} for object_id in sorted(stale)])
    return len(stale)


def main():
    parser = argparse.ArgumentParser(description='Sync canonical build pages into Algolia portfolio1.')
    parser.add_argument('--dist', type=Path, default=Path('dist'))
    parser.add_argument('--dry-run', action='store_true', help='Validate built pages without contacting Algolia.')
    args = parser.parse_args()
    try:
        if not args.dry_run:
            app = os.getenv('PUBLIC_ALGOLIA_APP_ID', '').strip()
            index = os.getenv('PUBLIC_ALGOLIA_INDEX_NAME', '').strip()
            key = os.getenv('ALGOLIA_WRITE_API_KEY', '').strip()
            if not re.fullmatch(r'[A-Za-z0-9]{10}', app) or index != INDEX or not key:
                raise ValueError('Set PUBLIC_ALGOLIA_APP_ID, PUBLIC_ALGOLIA_INDEX_NAME=portfolio1 and ALGOLIA_WRITE_API_KEY')
        records, skipped = records_for(args.dist)
        print(f'[algolia] Validated {len(records)} canonical pages; skipped {skipped} non-canonical or excluded pages.')
        if not args.dry_run:
            deleted = sync(Algolia(app, key), records)
            print(f'[algolia] Published {len(records)} records to {INDEX}; removed {deleted} stale managed records.')
    except (OSError, ValueError, ET.ParseError) as error:
        if isinstance(error, OSError):
            print('[algolia] Could not read built sitemap or page HTML.', file=sys.stderr)
        else:
            print(f'[algolia] {error}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
