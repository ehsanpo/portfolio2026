import { useState } from "react";
import { Check, Copy, Download, Terminal } from "lucide-react";
import { hubActionButton } from "./SkillActions";

type ShellKind = "shell" | "powershell";

interface SkillInstallPanelProps {
	slug: string;
	rawAssetPath: string;
	publicAssetUrl: string;
}

export default function SkillInstallPanel({
	slug,
	rawAssetPath,
	publicAssetUrl,
}: SkillInstallPanelProps) {
	const [activeShell, setActiveShell] = useState<ShellKind>("shell");
	const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

	const targetPath = `.agents/skills/${slug}/SKILL.md`;
	const commands: Record<ShellKind, string> = {
		shell: `mkdir -p ".agents/skills/${slug}" && curl -fsSL "${publicAssetUrl}" -o "${targetPath}"`,
		powershell: `New-Item -ItemType Directory -Force -Path ".agents/skills/${slug}" | Out-Null; Invoke-WebRequest -Uri "${publicAssetUrl}" -OutFile "${targetPath}"`,
	};
	const activeCommand = commands[activeShell];

	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(activeCommand);
			setCopyState("copied");
			window.setTimeout(() => setCopyState("idle"), 2000);
		} catch {
			setCopyState("error");
		}
	}

	return (
		<section
			aria-labelledby="skill-install-heading"
			className="bg-card border-ink dark:border-paper/40 mt-6 border-[1.5px] p-5 shadow-[4px_4px_0_var(--card-shadow)]"
		>
			<div className="flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-border pb-4">
				<div>
					<p className="label-mono text-muted-foreground">/ CLI Install</p>
					<h2 id="skill-install-heading" className="mt-1 text-xl font-bold tracking-[-0.02em]">
						Install to <code>{targetPath}</code>
					</h2>
				</div>
				<a
					href={rawAssetPath}
					download={`${slug}-SKILL.md`}
					className={hubActionButton}
				>
					<Download className="size-4 shrink-0" aria-hidden="true" />
					<span>Download SKILL.md</span>
				</a>
			</div>

			<p className="text-muted-foreground mt-3 text-sm leading-relaxed">
				Downloads the reviewed <code>SKILL.md</code> directly from this site into your project’s{" "}
				<code>.agents/skills/</code> directory. No external installer or remote script execution.
			</p>

			<div className="mt-4 flex flex-wrap items-center justify-between gap-3">
				<div
					role="tablist"
					aria-label="Install command shell"
					className="inline-flex flex-wrap gap-2"
				>
					<button
						type="button"
						role="tab"
						aria-selected={activeShell === "shell"}
						onClick={() => {
							setActiveShell("shell");
							setCopyState("idle");
						}}
						className={`inline-flex min-h-11 cursor-pointer items-center gap-2 border-[1.5px] px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.06em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
							activeShell === "shell"
								? "border-ink bg-ink text-paper dark:border-mustard dark:bg-mustard dark:text-ink"
								: "border-current bg-transparent hover:bg-mustard hover:text-ink hover:border-ink"
						}`}
					>
						<Terminal className="size-3.5 shrink-0" aria-hidden="true" />
						<span>Shell (macOS / Linux)</span>
					</button>
					<button
						type="button"
						role="tab"
						aria-selected={activeShell === "powershell"}
						onClick={() => {
							setActiveShell("powershell");
							setCopyState("idle");
						}}
						className={`inline-flex min-h-11 cursor-pointer items-center gap-2 border-[1.5px] px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.06em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
							activeShell === "powershell"
								? "border-ink bg-ink text-paper dark:border-mustard dark:bg-mustard dark:text-ink"
								: "border-current bg-transparent hover:bg-mustard hover:text-ink hover:border-ink"
						}`}
					>
						<Terminal className="size-3.5 shrink-0" aria-hidden="true" />
						<span>PowerShell (Windows)</span>
					</button>
				</div>

				<button type="button" onClick={handleCopy} className={hubActionButton}>
					{copyState === "copied" ? (
						<Check className="size-4 shrink-0" aria-hidden="true" />
					) : (
						<Copy className="size-4 shrink-0" aria-hidden="true" />
					)}
					<span>
						{copyState === "copied"
							? "Copied command"
							: copyState === "error"
								? "Copy failed"
								: "Copy command"}
					</span>
				</button>
			</div>

			<pre
				role="tabpanel"
				className="bg-muted border-border mt-3 overflow-x-auto border-[1.5px] p-4 font-mono text-xs leading-relaxed"
			>
				<code>{activeCommand}</code>
			</pre>

			<p className="sr-only" role="status" aria-live="polite">
				{copyState === "copied"
					? "Install command copied to clipboard."
					: copyState === "error"
						? "Could not access clipboard. Select and copy the command manually."
						: ""}
			</p>
		</section>
	);
}
