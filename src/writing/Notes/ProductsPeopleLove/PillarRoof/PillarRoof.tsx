'use client'

import { FigureRule } from '@/ui/figure/FigureRule'
import { SteppedFigure } from '@/ui/figure/SteppedFigure'
import { useFigureSteps } from '@/ui/figure/useFigureSteps'
import { FOUR_PILLARS } from '@/writing/Notes/ProductsPeopleLove/fourPillars'
import { Pillar } from '@/writing/Notes/ProductsPeopleLove/PillarRoof/Pillar'
import { PILLAR_ROOF_STEPS } from '@/writing/Notes/ProductsPeopleLove/PillarRoof/pillarRoofSteps'
import { Roof } from '@/writing/Notes/ProductsPeopleLove/PillarRoof/Roof'

const DRAWING = { width: 640, height: 250 }
const GROUND = { y: 190, from: 20, to: 620 }
const PILLAR = { firstCenter: 110, spacing: 140, height: 130 }
const WEAK_SHARE = 0.55

export function PillarRoof() {
	const { label, steps: stepList } = PILLAR_ROOF_STEPS
	const steps = useFigureSteps(stepList.length)
	const { weak, caption } = stepList[steps.step]
	const pillars = FOUR_PILLARS.map((pillar, index) => {
		const share = pillar === weak ? WEAK_SHARE : 1
		return {
			pillar,
			x: PILLAR.firstCenter + index * PILLAR.spacing,
			y: GROUND.y - PILLAR.height * share,
		}
	})
	return (
		<SteppedFigure steps={steps} {...DRAWING} label={label} caption={caption}>
			<FigureRule {...GROUND} />
			{pillars.map(({ pillar, x, y }) => (
				<Pillar
					key={pillar}
					label={pillar}
					center={x}
					top={y}
					groundY={GROUND.y}
					weak={pillar === weak}
				/>
			))}
			<Roof tops={pillars} />
		</SteppedFigure>
	)
}
