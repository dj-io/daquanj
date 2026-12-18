import Image from 'next/image'
import type { ComponentProps, SyntheticEvent } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

type ScenePosterProps = Omit<
	ComponentProps<typeof Image>,
	'fill' | 'onLoad' | 'onError'
> & {
	bleed: number
	shown?: boolean
	onShown?: () => void
}

function onceDecoded(onShown: () => void) {
	return (event: SyntheticEvent<HTMLImageElement>) =>
		void event.currentTarget
			.decode()
			.catch(() => undefined)
			.then(() => requestAnimationFrame(onShown))
}

export function ScenePoster({
	bleed,
	shown = true,
	onShown,
	alt,
	...image
}: ScenePosterProps) {
	return (
		<Box
			className={cn('pointer-events-none absolute', !shown && 'invisible')}
			style={{ inset: `${50 - 50 * bleed}%` }}
		>
			<Image
				alt={alt}
				fill
				onLoad={onShown && onceDecoded(onShown)}
				onError={onShown}
				{...image}
			/>
		</Box>
	)
}
