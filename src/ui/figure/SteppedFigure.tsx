import type { ReactNode } from 'react'
import { FigureDrawing } from '@/ui/figure/FigureDrawing'
import { FigureStage } from '@/ui/figure/FigureStage'
import { FigureStepCaption } from '@/ui/figure/FigureStepCaption'
import { FigureStepControls } from '@/ui/figure/FigureStepControls'
import { FigureStepHeader } from '@/ui/figure/FigureStepHeader'
import type { FigureSteps } from '@/ui/figure/useFigureSteps'

type SteppedFigureProps = {
	steps: FigureSteps
	width: number
	height: number
	label: string
	caption: ReactNode
	children: ReactNode
}

export function SteppedFigure({
	steps,
	width,
	height,
	label,
	caption,
	children,
}: SteppedFigureProps) {
	const { stageRef, ...controls } = steps
	return (
		<FigureStage ref={stageRef}>
			<FigureStepHeader step={steps.step} count={steps.count} />
			<FigureDrawing width={width} height={height} label={label}>
				{children}
			</FigureDrawing>
			<FigureStepCaption>{caption}</FigureStepCaption>
			<FigureStepControls {...controls} />
		</FigureStage>
	)
}
