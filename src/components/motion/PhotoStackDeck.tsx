import { CardStackDeck } from "./CardStackDeck";

interface Photo {
	src: string;
	alt: string;
	caption: string;
	position?: string;
}

interface PhotoStackDeckProps {
	photos: readonly Photo[];
	ariaLabel: string;
}

export function PhotoStackDeck({ photos, ariaLabel }: PhotoStackDeckProps) {
	const items = photos.map(({ src, alt, caption, position }) => ({
		id: src,
		label: caption,
		content: (
			<img
				src={src}
				alt={alt}
				loading="lazy"
				decoding="async"
				draggable={false}
				className="block aspect-[4/3] size-full object-cover"
				style={{ objectPosition: position }}
			/>
		),
	}));

	return (
		<CardStackDeck
			items={items}
			ariaLabel={ariaLabel}
			cardClassName="overflow-hidden"
			className="[&_button]:min-h-11 [&_button]:min-w-11 [&>div:last-child]:flex-wrap"
		/>
	);
}
