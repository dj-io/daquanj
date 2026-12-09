'use client'

import { usePaintKit } from '@/writing/figures/PaintingFigure/paint/usePaintKit'

/** The painting's SVG filters: paper grain, the wobble of a paint stick, thick impasto, and glow. */
export function PaintingFilters() {
	const { grain, stick, impasto, glow } = usePaintKit()
	return (
		<>
		<defs>
			<filter id={grain} x="0" y="0" width="100%" height="100%">
				<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" seed="7" result="n" />
				<feColorMatrix
					in="n"
					type="matrix"
					values="0 0 0 0 0.9  0 0 0 0 0.86  0 0 0 0 0.78  0 0 0 0.16 0" />
			</filter>
			<filter id={stick} x="-12%" y="-12%" width="124%" height="124%">
				<feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" seed="11" result="n" />
				<feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
			</filter>
			<filter id={impasto} x="-18%" y="-18%" width="136%" height="136%">
				<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="3" result="n" />
				<feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" />
				<feGaussianBlur stdDeviation="0.35" />
			</filter>
			<filter id={glow} x="-40%" y="-40%" width="180%" height="180%">
				<feGaussianBlur stdDeviation="4.5" result="b" />
				<feMerge>
					<feMergeNode in="b" />
					<feMergeNode in="SourceGraphic" />
				</feMerge>
			</filter>
		</defs>
		</>
	)
}
