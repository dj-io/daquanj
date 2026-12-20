import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { FigureButton } from '@/ui/figure/FigureButton'
import { FIGURE_CONTROLS_COPY } from '@/ui/figure/figureControlsCopy'
import { Stack } from '@/ui/primitives/Stack'

type FigureStepControlsProps = {
	playing: boolean
	back: () => void
	next: () => void
	togglePlaying: () => void
}

const ICON_SIZE = 14

export function FigureStepControls({
	playing,
	back,
	next,
	togglePlaying,
}: FigureStepControlsProps) {
	const copy = FIGURE_CONTROLS_COPY
	return (
		<Stack direction='row' align='center' justify='center' gap='sm'>
			<FigureButton label={copy.back} onClick={back}>
				<ChevronLeft size={ICON_SIZE} />
			</FigureButton>
			<FigureButton
				label={playing ? copy.pause : copy.play}
				onClick={togglePlaying}
				variant='solid'
			>
				{playing ? (
					<Pause size={ICON_SIZE} fill='currentColor' />
				) : (
					<Play size={ICON_SIZE} fill='currentColor' />
				)}
			</FigureButton>
			<FigureButton label={copy.next} onClick={next}>
				<ChevronRight size={ICON_SIZE} />
			</FigureButton>
		</Stack>
	)
}
