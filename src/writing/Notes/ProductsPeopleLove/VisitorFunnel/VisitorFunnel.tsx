'use client'

import { useEffect, useRef, useState } from 'react'
import { FigureDrawing } from '@/ui/figure/FigureDrawing'
import { FigureSlider } from '@/ui/figure/FigureSlider'
import { FigureSliders } from '@/ui/figure/FigureSliders'
import { FigureStage } from '@/ui/figure/FigureStage'
import { useInView } from '@/ui/figure/useInView'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { FunnelBand } from '@/writing/Notes/ProductsPeopleLove/VisitorFunnel/FunnelBand'
import { FunnelShape } from '@/writing/Notes/ProductsPeopleLove/VisitorFunnel/FunnelShape'
import { FunnelStage } from '@/writing/Notes/ProductsPeopleLove/VisitorFunnel/FunnelStage'
import { VisitorFlow } from '@/writing/Notes/ProductsPeopleLove/VisitorFunnel/VisitorFlow'
import { Visitors } from '@/writing/Notes/ProductsPeopleLove/VisitorFunnel/Visitors'
import { VISITOR_FUNNEL_STAGES } from '@/writing/Notes/ProductsPeopleLove/VisitorFunnel/visitorFunnelStages'

const DRAWING = { width: 640, height: 260 }
const LONGEST_FRAME_SECONDS = 0.05

function useVisitorFlow(
	shape: FunnelShape,
	shares: number[],
	running: boolean,
) {
	const [flow] = useState(() => new VisitorFlow())
	const [visitors, setVisitors] = useState(flow.visitors)
	const latest = useRef({ shape, shares })
	useEffect(() => {
		latest.current = { shape, shares }
	})
	useEffect(() => {
		if (!running) return
		let last = performance.now()
		let frame = requestAnimationFrame(function advance(now) {
			const seconds = Math.min((now - last) / 1000, LONGEST_FRAME_SECONDS)
			last = now
			flow.step(seconds, latest.current.shape, latest.current.shares)
			setVisitors(flow.visitors)
			frame = requestAnimationFrame(advance)
		})
		return () => cancelAnimationFrame(frame)
	}, [running, flow])
	return running ? visitors : []
}

export function VisitorFunnel() {
	const { label, people, startPercent, stages } = VISITOR_FUNNEL_STAGES
	const [percents, setPercents] = useState(stages.map(() => startPercent))
	const [stageElement, stageRef] = useState<HTMLDivElement | null>(null)
	const inView = useInView(stageElement)
	const reduceMotion = usePrefersReducedMotion()
	const running = inView && !reduceMotion
	const shares = percents.map((percent) => percent / 100)
	const shape = new FunnelShape(shares)
	const visitors = useVisitorFlow(shape, shares, running)
	const countAt = (index: number) => Math.round(people * shape.reached[index])
	const setPercent = (index: number, percent: number) =>
		setPercents(percents.with(index, percent))

	return (
		<FigureStage ref={stageRef}>
			<FigureDrawing {...DRAWING} label={label}>
				<FunnelBand outline={shape.outline()} />
				{stages.map(({ pillar, reached, lost }, index) => (
					<FunnelStage
						key={pillar}
						start={shape.stageStart(index)}
						width={shape.stageWidth}
						pillar={pillar}
						count={countAt(index)}
						reached={reached}
						lost={
							lost === undefined
								? undefined
								: {
										count: countAt(index - 1) - countAt(index),
										label: lost,
									}
						}
					/>
				))}
				<Visitors visitors={visitors} fallFrom={shape.bottom} />
			</FigureDrawing>
			<FigureSliders>
				{stages.map(({ pillar }, index) => (
					<FigureSlider
						key={pillar}
						label={pillar}
						percent={percents[index]}
						onChange={(percent) => setPercent(index, percent)}
					/>
				))}
			</FigureSliders>
		</FigureStage>
	)
}
