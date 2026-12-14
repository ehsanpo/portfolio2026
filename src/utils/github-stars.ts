import { randomUUID } from "node:crypto";
import { readFile, rename, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

interface Star {
	full_name: string;
	html_url: string;
	starred_at: string;
	description: string | null;
	stargazers_count: number;
	forks_count: number;
	fork: boolean;
}

const record = (value: unknown) =>
	value !== null && typeof value === "object" && !Array.isArray(value) ? value : null;

function parseStar(value: unknown): Star {
	const row = record(value);
	if (!row || !("full_name" in row) || typeof row.full_name !== "string" ||
		!/^[\w.-]+\/[\w.-]+$/.test(row.full_name) ||
		!("html_url" in row) || row.html_url !== `https://github.com/${row.full_name}` ||
		!("starred_at" in row) || typeof row.starred_at !== "string" || !Number.isFinite(Date.parse(row.starred_at)) ||
		!("description" in row) || (row.description !== null && typeof row.description !== "string") ||
		!("stargazers_count" in row) || typeof row.stargazers_count !== "number" || !Number.isSafeInteger(row.stargazers_count) || row.stargazers_count < 0 ||
		!("forks_count" in row) || typeof row.forks_count !== "number" || !Number.isSafeInteger(row.forks_count) || row.forks_count < 0 ||
		!("fork" in row) || typeof row.fork !== "boolean") {
		throw new Error("invalid GitHub star payload");
	}
	const { full_name, html_url, starred_at, description, stargazers_count, forks_count, fork } = row;
	return { full_name, html_url, starred_at, description, stargazers_count, forks_count, fork };
}

export async function fetchGitHubStars(username: string, token?: string, request = fetch): Promise<Star[]> {
	const headers = new Headers({ Accept: "application/vnd.github.star+json", "User-Agent": "portfolio-social-feed" });
	if (token?.trim()) headers.set("Authorization", `Bearer ${token.trim()}`);
	const signal = AbortSignal.timeout(20_000);
	const stars: Star[] = [];
	const seen = new Set<string>();
	for (let page = 1; page <= 100; page++) {
		const url = `https://api.github.com/users/${encodeURIComponent(username)}/starred?per_page=100&page=${page}`;
		const response = await request(url, { headers, signal, redirect: "error" });
		if (!response.ok) throw new Error(`GitHub HTTP ${response.status} on page ${page}`);
		const items: unknown = await response.json();
		if (!Array.isArray(items) || items.length > 100 || (page > 1 && !items.length)) {
			throw new Error("invalid GitHub stars page");
		}
		for (const item of items) {
			const row = record(item);
			const repo = row && "repo" in row ? record(row.repo) : null;
			if (!row || !("starred_at" in row) || !repo || !("private" in repo) || typeof repo.private !== "boolean" ||
				!("visibility" in repo) || typeof repo.visibility !== "string") {
				throw new Error("invalid GitHub stars item");
			}
			if (repo.private || repo.visibility !== "public") continue;
			const star = parseStar({ ...repo, starred_at: row.starred_at });
			if (seen.has(star.full_name.toLowerCase())) throw new Error("duplicate GitHub star across pages");
			seen.add(star.full_name.toLowerCase());
			stars.push(star);
		}
		if (!/;\s*rel="next"/i.test(response.headers.get("link") ?? "")) return stars;
	}
	throw new Error("GitHub stars pagination limit exceeded");
}

export async function loadGitHubStars(options: {
	username: string;
	legacyUsername: string;
	cacheUrl: URL;
	refresh: boolean;
	token?: string;
	request?: typeof fetch;
}): Promise<Star[]> {
	const { username, legacyUsername, cacheUrl, refresh, token, request } = options;
	if (refresh) {
		const temp = `${fileURLToPath(cacheUrl)}.${randomUUID()}.tmp`;
		try {
			const stars = await fetchGitHubStars(username, token, request);
			const fetchedAt = new Date().toISOString();
			await writeFile(temp, `${JSON.stringify({ username, fetchedAt, stars }, null, "\t")}\n`, { flag: "wx" });
			await rename(temp, cacheUrl);
			console.info(`[social] GitHub stars fresh: ${stars.length} public stars, fetched ${fetchedAt}`);
			return stars;
		} catch (error) {
			await rm(temp, { force: true }).catch(() => undefined);
			const message = error instanceof Error && /^GitHub HTTP \d{3} on page \d+$/.test(error.message)
				? error.message : "request, response validation, or snapshot write failed";
			console.warn(`[social] GitHub stars refresh failed: ${message}`);
		}
	}
	const value: unknown = JSON.parse(await readFile(cacheUrl, "utf8"));
	if (Array.isArray(value) && username === legacyUsername) {
		console.warn("[social] GitHub stars: using legacy snapshot (fetch date unknown)");
		return value.map(parseStar);
	}
	const snapshot = record(value);
	if (!snapshot || !("username" in snapshot) || snapshot.username !== username ||
		!("fetchedAt" in snapshot) || typeof snapshot.fetchedAt !== "string" || !Number.isFinite(Date.parse(snapshot.fetchedAt)) ||
		!("stars" in snapshot) || !Array.isArray(snapshot.stars)) {
		throw new Error("[social] No valid GitHub stars snapshot for the configured username");
	}
	const stars = snapshot.stars.map(parseStar);
	console.warn(`[social] GitHub stars: using snapshot fetched ${snapshot.fetchedAt}`);
	return stars;
}
