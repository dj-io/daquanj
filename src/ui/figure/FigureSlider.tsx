import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'

const TRACK = cn(
	'h-4 w-full cursor-pointer appearance-none bg-transparent',
	'[&::-webkit-slider-runnable-track]:h-px',
	'[&::-webkit-slider-runnable-track]:bg-foreground/30',
	'[&::-webkit-slider-thumb]:-mt-[6.5px] [&::-webkit-slider-thumb]:size-3.5',
	'[&::-webkit-slider-thumb]:appearance-none',
	'[&::-webkit-slider-thumb]:rounded-full',
	'[&::-webkit-slider-thumb]:bg-foreground',
	'[&::-moz-range-track]:h-px [&::-moz-range-track]:bg-foreground/30',
	'[&::-moz-range-thumb]:size-3.5 [&::-moz-range-thumb]:rounded-full',
	'[&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-foreground',
	'focus-visible:outline-2 focus-visible:outline-offset-4',
	'focus-visible:outline-foreground',
)

type FigureSliderProps = {
	label: string
	percent: number
	onChange: (percent: number) => void
}

export function FigureSlider({ label, percent, onChange }: FigureSliderProps) {
	return (
		<Stack as='label' gap='xs'>
			<Stack direction='row' justify='between'>
				<Text size='xs' tone='default' mono caps className='tracking-[0.1em]'>
					{label}
				</Text>
				<Text size='xs' tone='muted' mono>
					{percent}%
				</Text>
			</Stack>
			<Box
				as='input'
				type='range'
				min={0}
				max={100}
				value={percent}
				onChange={(event: { target: HTMLInputElement }) =>
					onChange(Number(event.target.value))
				}
				className={TRACK}
			/>
		</Stack>
	)
}
