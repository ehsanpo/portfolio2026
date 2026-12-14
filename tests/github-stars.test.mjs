import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { loadGitHubStars } from "../src/utils/github-stars.ts";

const star = (name, visibility = "public") => ({
	starred_at: "2026-10-11T12:40:41Z",
	repo: {
		full_name: `org/${name}`,
		html_url: `https://github.com/org/${name}`,
		description: null,
		stargazers_count: 7,
		forks_count: 0,
		fork: false,
		private: visibility === "private",
		visibility,
	},
});

const next = { link: '<https://api.github.com/users/owner/starred?per_page=100&page=2>; rel="next"' };

async function cache(t) {
	const dir = await mkdtemp(join(tmpdir(), "github-stars-test-"));
	t.after(() => rm(dir, { recursive: true, force: true }));
	const cacheUrl = pathToFileURL(join(dir, "cache.json"));
	const previous = star("previous");
	const initial = JSON.stringify([{ ...previous.repo, starred_at: previous.starred_at }]);
	await writeFile(cacheUrl, initial);
	return { initial, options: { username: "owner", legacyUsername: "owner", cacheUrl, refresh: true } };
}

test("refresh follows pagination, publishes only public stars, and records the fetch time", async (t) => {
	const { options } = await cache(t);
	const pages = [];
	const stars = await loadGitHubStars({ ...options, request: async (url, init) => {
		const page = new URL(url).searchParams.get("page");
		assert.ok(init.signal instanceof AbortSignal);
		assert.equal(init.redirect, "error");
		pages.push(page);
		return page === "1"
			? Response.json([star("one"), star("private", "private"), star("internal", "internal")], { headers: next })
			: Response.json([star("two")]);
	} });
	assert.deepEqual(pages, ["1", "2"]);
	assert.deepEqual(stars.map((entry) => entry.full_name), ["org/one", "org/two"]);
	const written = JSON.parse(await readFile(options.cacheUrl, "utf8"));
	assert.deepEqual(written.stars, stars);
	assert.equal(written.username, "owner");
	assert.ok(Number.isFinite(Date.parse(written.fetchedAt)));
});

test("later-page failure or malformed response preserves the prior snapshot byte-for-byte", async (t) => {
	const { options, initial } = await cache(t);
	for (const failedPage of [() => new Response(null, { status: 403 }), () => Response.json([{ repo: null }])]) {
		const stars = await loadGitHubStars({ ...options, request: async (url) => new URL(url).searchParams.get("page") === "1"
			? Response.json([star("partial")], { headers: next })
			: failedPage() });
		assert.deepEqual(stars.map((entry) => entry.full_name), ["org/previous"]);
		assert.equal(await readFile(options.cacheUrl, "utf8"), initial);
	}
});

test("a complete empty result replaces the snapshot, and development reads it offline", async (t) => {
	const { options } = await cache(t);
	assert.deepEqual(await loadGitHubStars({ ...options, request: async () => Response.json([]) }), []);
	await assert.rejects(loadGitHubStars({ ...options, username: "other", refresh: false }), /No valid GitHub stars snapshot/);
	assert.deepEqual(await loadGitHubStars({ ...options, refresh: false, request: async () => assert.fail("network requested") }), []);
});
