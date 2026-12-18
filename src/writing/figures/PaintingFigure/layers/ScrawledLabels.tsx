'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { Scrawl } from '@/writing/figures/PaintingFigure/paint/Scrawl'
import { Animated } from '@/writing/figures/PaintingFigure/paint/Animated'
import { usePaintKit } from '@/writing/figures/PaintingFigure/paint/usePaintKit'
import { INK } from '@/writing/figures/PaintingFigure/ink'

export function ScrawledLabels() {
	const { stick } = usePaintKit()
	return (
		<>
		<Animated effect='jitter'  filter={`url(#${stick})`}>
			<Scrawl
				x={198}
				y={62}
				color={INK.chalk}
				size={34}
				tiltDegrees={-8}
				delayMs={80}
			>
				RAMESES II
			</Scrawl>
			<Stroke as='line'
				x1="196"
				y1="68"
				x2="468"
				y2="50"
				stroke={INK.red}
				strokeWidth="5"
				delayMs={220} />
			<Scrawl
				x={228}
				y={102}
				color={INK.yellow}
				size={26}
				tiltDegrees={-4}
				delayMs={140}
			>
				RAMESES II
			</Scrawl>
			<Scrawl
				x={448}
				y={128}
				color={INK.cyanHot}
				size={22}
				tiltDegrees={6}
				delayMs={180}
			>
				CROWN COPYRIGHT
			</Scrawl>
			<Scrawl x={472} y={146} color={INK.cyan} size={24} delayMs={200}>
				©
			</Scrawl>
			<Scrawl
				x={428}
				y={258}
				color={INK.cyan}
				size={16}
				delayMs={220}
				textAnchor="middle"
			>
				CROWN
			</Scrawl>
			<Scrawl
				x={78}
				y={188}
				color={INK.bone}
				size={18}
				tiltDegrees={-18}
				delayMs={120}
			>
				SCALP
			</Scrawl>
			<Scrawl x={332} y={500} color={INK.red} size={28} delayMs={200}>
				TEETH
			</Scrawl>
			<Scrawl
				x={54}
				y={524}
				color={INK.chalk}
				size={26}
				tiltDegrees={-12}
				delayMs={160}
			>
				JAW
			</Scrawl>
			<Scrawl x={88} y={704} color={INK.ochre} size={32} delayMs={240}>
				TORSO
			</Scrawl>
			<Stroke as='line'
				x1="88"
				y1="708"
				x2="210"
				y2="708"
				stroke={INK.yellow}
				strokeWidth="3"
				delayMs={280} />
			<Scrawl
				x={556}
				y={252}
				color={INK.yellow}
				size={15}
				tiltDegrees={-7}
				delayMs={180}
			>
				SIDE VIEW OF HEAD
			</Scrawl>
			<Scrawl x={604} y={478} color={INK.magenta} size={26} delayMs={220}>
				PEZ
			</Scrawl>
			<Scrawl
				x={640}
				y={176}
				color={INK.red}
				size={28}
				tiltDegrees={8}
				delayMs={160}
			>
				II
			</Scrawl>
			<Scrawl
				x={430}
				y={710}
				color={INK.chalk}
				size={18}
				tiltDegrees={-3}
				delayMs={260}
				opacity="0.75"
			>
				KINGS
			</Scrawl>
		</Animated>
		</>
	)
}
