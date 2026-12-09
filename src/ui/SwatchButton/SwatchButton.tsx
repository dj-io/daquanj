import type { ComponentProps } from 'react'
import { Stack } from '@/ui/primitives/Stack'
import { Swatch } from '@/ui/primitives/Swatch'
import { Text } from '@/ui/primitives/Text'
import { Button } from '@/ui/shadcn/button'

type SwatchButtonProps = {
	label: string
	swatch: ComponentProps<typeof Swatch>['color']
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
		<Stack direction='row' align='center' gap='sm' className={className}>
			<Swatch color={swatch} />
			<Button
				variant='ghost'
				size='icon'
				className='flex items-center justify-between'
				{...buttonProps}
			>
				<Text size='sm' tone='grit' weight='semibold' tight>
					{label}
				</Text>
			</Button>
		</Stack>
	)
}
