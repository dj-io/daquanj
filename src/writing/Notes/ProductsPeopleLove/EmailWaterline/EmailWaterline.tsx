'use client'

import { FigureDrawing } from '@/ui/figure/FigureDrawing'
import { FigureStage } from '@/ui/figure/FigureStage'
import { FigureStepCaption } from '@/ui/figure/FigureStepCaption'
import { FigureStepControls } from '@/ui/figure/FigureStepControls'
import { FigureStepHeader } from '@/ui/figure/FigureStepHeader'
import { useFigureSteps } from '@/ui/figure/useFigureSteps'
import { EmailRoute } from '@/writing/Notes/ProductsPeopleLove/EmailWaterline/EmailRoute'
import {
	EmailStop,
	type StopState,
} from '@/writing/Notes/ProductsPeopleLove/EmailWaterline/EmailStop'
import {
	EMAIL_WATERLINE_STOPS,
	type Layer,
} from '@/writing/Notes/ProductsPeopleLove/EmailWaterline/emailWaterlineStops'
import { Waterline } from '@/writing/Notes/ProductsPeopleLove/EmailWaterline/Waterline'

const DRAWING = { width: 640, height: 240 }
const WATERLINE_Y = 120
const LAYER_Y: Record<Layer, number> = { product: 48, engine: 192 }

function stopState(stop: number, current: number): StopState {
	if (stop === current) return 'current'
	return stop < current ? 'visited' : 'ahead'
}

export function EmailWaterline() {
	const { label, layers, stops } = EMAIL_WATERLINE_STOPS
	const { stageRef, ...steps } = useFigureSteps(stops.length)
	const points = stops.map(({ x, layer }) => ({ x, y: LAYER_Y[layer] }))
	return (
		<FigureStage ref={stageRef}>
			<FigureStepHeader step={steps.step} count={steps.count} />
			<FigureDrawing {...DRAWING} label={label}>
				<Waterline
					y={WATERLINE_Y}
					width={DRAWING.width}
					above={layers.product}
					below={layers.engine}
				/>
				<EmailRoute
					points={points}
					travelled={steps.step / (stops.length - 1)}
				/>
				{stops.map((stop, index) => (
					<EmailStop
						key={stop.label}
						label={stop.label}
						x={points[index].x}
						y={points[index].y}
						state={stopState(index, steps.step)}
					/>
				))}
			</FigureDrawing>
			<FigureStepCaption>{stops[steps.step].caption}</FigureStepCaption>
			<FigureStepControls {...steps} />
		</FigureStage>
	)
}
