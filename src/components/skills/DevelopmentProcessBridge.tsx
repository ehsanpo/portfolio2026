import {
	AppWindow,
	Bot,
	ClipboardList,
	Database,
	GitPullRequest,
	Network,
	PenTool,
	Radar,
} from "lucide-react";
import { BrandBridge } from "../motion-brew/BrandBridge";
import type { BridgeNode } from "../motion-brew/BrandBridge";

const iconClass = "size-3.5 sm:size-4";
const inputs = [
	{
		id: "specs",
		name: "Product Specs",
		color: "#ef5b3b",
		icon: <ClipboardList className={iconClass} />,
		description: "Turn Jira tickets and RFCs into a problem statement and acceptance criteria.",
	},
	{
		id: "design",
		name: "UI/UX Design",
		color: "#f3a6bb",
		icon: <PenTool className={iconClass} />,
		description: "Map the flow in Figma, then check the states against the design system.",
	},
	{
		id: "architecture",
		name: "Architecture",
		color: "#76a0e2",
		icon: <Network className={iconClass} />,
		description: "Define API contracts and data models before splitting the work.",
	},
	{
		id: "ai",
		name: "AI Tooling",
		color: "#f4b829",
		icon: <Bot className={iconClass} />,
		description: "Use skills and agents to prototype; review the result before it ships.",
	},
] satisfies BridgeNode[];

const outputs = [
	{
		id: "ui",
		name: "TypeScript & UI",
		color: "#93d3b0",
		icon: <AppWindow className={iconClass} />,
		description: "Build responsive, keyboard-accessible interfaces in React and Astro.",
	},
	{
		id: "api",
		name: "Backend & APIs",
		color: "#f4b829",
		icon: <Database className={iconClass} />,
		description: "Implement the API and database changes behind the agreed contract.",
	},
	{
		id: "qa",
		name: "Testing & QA",
		color: "#76a0e2",
		icon: <GitPullRequest className={iconClass} />,
		description: "Run type checks and accessibility audits; exercise edge cases before merging.",
	},
	{
		id: "ship",
		name: "Ship & Monitor",
		color: "#ef5b3b",
		icon: <Radar className={iconClass} />,
		description: "Deploy through CI/CD and watch production for regressions after release.",
	},
] satisfies BridgeNode[];

export function DevelopmentProcessBridge() {
	return (
		<BrandBridge
			inputs={inputs}
			outputs={outputs}
			autoplay
			hub={
				<div className="text-center">
					<span aria-hidden="true" className="font-pixel block text-xl leading-none sm:text-2xl">
						EP
					</span>
					<span className="block font-mono text-[10px] font-semibold">BUILD</span>
				</div>
			}
		/>
	);
}
