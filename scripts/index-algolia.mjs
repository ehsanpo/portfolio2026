import { spawnSync } from "node:child_process";

const result = spawnSync("python", ["scripts/index_algolia.py", ...process.argv.slice(2)], { stdio: "inherit" });
if (result.error) console.error("[algolia] Could not start Python. Install Python and put it on PATH.");
process.exitCode = result.status ?? 1;
