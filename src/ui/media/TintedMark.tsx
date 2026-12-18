import type { CSSProperties } from 'react'
import { cn } from '@/ui/cn'

type TintedMarkProps = {
	// Only its opaque pixels matter: the shape, not the colour.
	src: string
	className?: string
}

// Filled with the page's ink, so it follows the theme whatever colour the image
// was exported in.
export function TintedMark({ src, className }: TintedMarkProps) {
	const shape = {
		maskImage: `url(${src})`,
		WebkitMaskImage: `url(${src})`,
	} as CSSProperties

	return (
		<span
			aria-hidden
			className={cn(
				'block bg-foreground',
				'[mask-position:center] [mask-repeat:no-repeat]',
				'[mask-size:contain]',
				className,
			)}
			style={shape}
		/>
	)
}
