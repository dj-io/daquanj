import type { CSSProperties } from 'react'
import { cn } from '@/ui/cn'

type TintedMarkProps = {
	src: string
	className?: string
}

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
