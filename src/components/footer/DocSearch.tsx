import { useEffect, useRef, useState } from "react";
import type { DocSearchInstance } from "@docsearch/js/docsearch";
import "@docsearch/css/dist/style.css";

interface DocSearchProps {
	appId: string;
	apiKey: string;
	indexName: string;
}

const style = `
	.DocSearch-Button {
		margin-left: 0 !important;
	}
`;

export default function DocSearch({ appId, apiKey, indexName }: DocSearchProps) {
	const searchButtonRef = useRef<HTMLDivElement>(null);
	const [failed, setFailed] = useState(false);

	useEffect(() => {
		const container = searchButtonRef.current;
		if (!container) return;

		let disposed = false;
		let instance: DocSearchInstance | undefined;

		const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
		const htmlElement = document.documentElement;
		const isDark = htmlElement.classList.contains("dark") || prefersDark;

		import("@docsearch/js/docsearch").then(({ default: docsearch }) => {
			if (disposed) return;
			instance = docsearch({
				container,
				appId,
				apiKey,
				indices: [indexName],
				placeholder: "Search...",
				onClose: () => {
					if (container.dataset.restoreHeaderFocus !== "true") return;
					delete container.dataset.restoreHeaderFocus;
					requestAnimationFrame(() => {
						if (!disposed) document.getElementById("header-docsearch")?.focus();
					});
				},
				translations: {
					button: {
						buttonText: "Search",
						buttonAriaLabel: "Search",
					},
				},
			});
		}).catch(() => {
			if (!disposed) setFailed(true);
		});

		if (isDark) {
			htmlElement.setAttribute("data-theme", "dark");
		}

		const observer = new MutationObserver(() => {
			const isDarkNow = htmlElement.classList.contains("dark");
			htmlElement.setAttribute("data-theme", isDarkNow ? "dark" : "light");
		});

		observer.observe(htmlElement, {
			attributes: true,
			attributeFilter: ["class"],
		});

		return () => {
			disposed = true;
			instance?.destroy();
			observer.disconnect();
		};
	}, [appId, apiKey, indexName]);

	return (
		<>
			<style dangerouslySetInnerHTML={{ __html: style }} />
			<div ref={searchButtonRef} data-docsearch={failed ? "failed" : "loading"} />
			<p role="status">{failed ? "Search could not load. Reload the page to try again." : ""}</p>
		</>
	);
}
