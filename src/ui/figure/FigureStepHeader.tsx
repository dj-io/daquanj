import { FIGURE_CONTROLS_COPY } from '@/ui/figure/figureControlsCopy'
import { Text } from '@/ui/primitives/Text'

type FigureStepHeaderProps = { step: number; count: number }

export function FigureStepHeader({ step, count }: FigureStepHeaderProps) {
	return (
		<Text
			as='p'
			size='xs'
			tone='muted'
			mono
			align='center'
			className='tracking-[0.1em]'
		>
			{FIGURE_CONTROLS_COPY.stepOf(step + 1, count)}
		</Text>
	)
}
