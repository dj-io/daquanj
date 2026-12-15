import type { CSSProperties } from 'react'
import { cn } from '@/ui/cn'

type TintedMarkProps = {
	/** An image whose shape, not colour, is the mark: its opaque pixels. */
	src: string
	/** Places and sizes it. */
	className?: string
}

/**
 * A one-colour mark cut from an image's shape and filled with the page's
 * ink, so it follows the theme whatever colour the image was exported in.
 */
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
