import Image from 'next/image'
import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

type ScenePosterProps = Omit<ComponentProps<typeof Image>, 'fill'> & {
	bleed: number
	shown: boolean
}

export function ScenePoster({ bleed, shown, alt, ...image }: ScenePosterProps) {
	return (
		<Box
			className={cn('pointer-events-none absolute', !shown && 'invisible')}
			style={{ inset: `${50 - 50 * bleed}%` }}
		>
			<Image alt={alt} fill {...image} />
		</Box>
	)
}
