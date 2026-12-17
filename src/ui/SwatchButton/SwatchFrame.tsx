import type { ComponentProps, ReactNode } from 'react'
import { Stack } from '@/ui/primitives/Stack'
import { Swatch } from '@/ui/primitives/Swatch'

type SwatchFrameProps = {
	swatch: ComponentProps<typeof Swatch>['color']
	/** Places the action among its siblings. */
	className?: string
	children: ReactNode
}

/** A coloured square beside an action, the way the header marks them. */
export function SwatchFrame({ swatch, className, children }: SwatchFrameProps) {
	return (
		<Stack direction='row' align='center' gap='sm' className={className}>
			<Swatch color={swatch} />
			{children}
		</Stack>
	)
}
