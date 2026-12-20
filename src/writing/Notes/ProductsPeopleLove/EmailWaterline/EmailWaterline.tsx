'use client'

import { SteppedFigure } from '@/ui/figure/SteppedFigure'
import { useFigureSteps } from '@/ui/figure/useFigureSteps'
import { EmailRoute } from '@/writing/Notes/ProductsPeopleLove/EmailWaterline/EmailRoute'
import {
	EmailStop,
	type StopState,
} from '@/writing/Notes/ProductsPeopleLove/EmailWaterline/EmailStop'
import {
	EMAIL_WATERLINE_STOPS,
	type WaterlineLayer,
} from '@/writing/Notes/ProductsPeopleLove/EmailWaterline/emailWaterlineStops'
import { Waterline } from '@/writing/Notes/ProductsPeopleLove/EmailWaterline/Waterline'

const DRAWING = { width: 640, height: 240 }
const WATERLINE_Y = 120
const LAYER_Y: Record<WaterlineLayer, number> = { product: 48, engine: 192 }

function stopState(stop: number, current: number): StopState {
	if (stop === current) return 'current'
	return stop < current ? 'visited' : 'ahead'
}

export function EmailWaterline() {
	const { label, layers, stops } = EMAIL_WATERLINE_STOPS
	const steps = useFigureSteps(stops.length)
	const points = stops.map(({ x, layer }) => ({ x, y: LAYER_Y[layer] }))
	return (
		<SteppedFigure
			steps={steps}
			{...DRAWING}
			label={label}
			caption={stops[steps.step].caption}
		>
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
		</SteppedFigure>
	)
}
