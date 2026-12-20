'use client'

import { FigureDrawing } from '@/ui/figure/FigureDrawing'
import { FigureStage } from '@/ui/figure/FigureStage'
import { FigureStepCaption } from '@/ui/figure/FigureStepCaption'
import { FigureStepControls } from '@/ui/figure/FigureStepControls'
import { FigureStepHeader } from '@/ui/figure/FigureStepHeader'
import { useFigureSteps } from '@/ui/figure/useFigureSteps'
import { FOUR_PILLARS } from '@/writing/Notes/ProductsPeopleLove/fourPillars'
import { Ground } from '@/writing/Notes/ProductsPeopleLove/PillarRoof/Ground'
import { Pillar } from '@/writing/Notes/ProductsPeopleLove/PillarRoof/Pillar'
import { PILLAR_ROOF_STEPS } from '@/writing/Notes/ProductsPeopleLove/PillarRoof/pillarRoofSteps'
import { Roof } from '@/writing/Notes/ProductsPeopleLove/PillarRoof/Roof'

const DRAWING = { width: 640, height: 250 }
const GROUND = { y: 190, from: 20, to: 620 }
const PILLAR = { firstCenter: 110, spacing: 140, height: 130 }
const WEAK_SHARE = 0.55

export function PillarRoof() {
	const { stageRef, ...steps } = useFigureSteps(PILLAR_ROOF_STEPS.steps.length)
	const { weak, caption } = PILLAR_ROOF_STEPS.steps[steps.step]
	const pillars = FOUR_PILLARS.map((pillar, index) => {
		const share = pillar === weak ? WEAK_SHARE : 1
		return {
			pillar,
			x: PILLAR.firstCenter + index * PILLAR.spacing,
			y: GROUND.y - PILLAR.height * share,
		}
	})
	return (
		<FigureStage ref={stageRef}>
			<FigureStepHeader step={steps.step} count={steps.count} />
			<FigureDrawing {...DRAWING} label={PILLAR_ROOF_STEPS.label}>
				<Ground {...GROUND} />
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
			</FigureDrawing>
			<FigureStepCaption>{caption}</FigureStepCaption>
			<FigureStepControls {...steps} />
		</FigureStage>
	)
}
