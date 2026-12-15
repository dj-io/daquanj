import type { ComponentProps } from 'react'
import { Button } from '@/ui/shadcn/button'
import { SwatchFrame } from '@/ui/SwatchButton/SwatchFrame'
import { SwatchLabel } from '@/ui/SwatchButton/SwatchLabel'

type SwatchButtonProps = {
	label: string
	swatch: ComponentProps<typeof SwatchFrame>['swatch']
	/** Places the action among its siblings. */
	className?: string
} & Omit<ComponentProps<typeof Button>, 'className'>

/** A coloured square beside a bold, uppercase text button. */
export function SwatchButton({
	label,
	swatch,
	className,
	...buttonProps
}: SwatchButtonProps) {
	return (
		<SwatchFrame swatch={swatch} className={className}>
			<Button
				variant='ghost'
				size='icon'
				className='flex items-center justify-between'
				{...buttonProps}
			>
				<SwatchLabel>{label}</SwatchLabel>
			</Button>
		</SwatchFrame>
	)
}
