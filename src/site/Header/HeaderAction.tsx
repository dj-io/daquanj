import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'
import { Button } from '@/ui/shadcn/button'

type HeaderActionProps = {
	label: string
	/** Tailwind background for the square beside the label. */
	swatch: string
} & ComponentProps<typeof Button>

/** One of the header's actions: a coloured square and a text button. */
export function HeaderAction({
	label,
	swatch,
	className,
	...buttonProps
}: HeaderActionProps) {
	return (
		<Stack direction='row' align='center' gap='sm' className={className}>
			<Box className={cn('h-3 w-3 rounded-xs transition-colors', swatch)} />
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
