'use client'

import { useRef, useLayoutEffect, type RefObject } from 'react'
import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'
import { asBoolean } from '@/writing/figures/spec/asBoolean'
import { asString } from '@/writing/figures/spec/asString'
import { CompassDrawing } from '@/writing/figures/CompassFigure/CompassDrawing'
import { select, timer, type Timer, type Selection } from 'd3'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { COMPASS_GEOMETRY } from '@/writing/figures/CompassFigure/compassGeometry'
import { CompassMotion, type CompassPose } from '@/writing/figures/CompassFigure/CompassMotion'

const DEFAULT_LABEL = 'Proven with Grit'

// Clamp each frame's step, in seconds, so a stalled tab doesn't jump.
const MIN_STEP = 0.008
const MAX_STEP = 0.033

const { degreesPerRadian, origin, restOpening, restSpin } = COMPASS_GEOMETRY

/** Moves the drawing's parts to a pose. */
function poseCompass(
	svg: Selection<SVGSVGElement, unknown, null, undefined>,
	{ opening, y }: CompassPose,
) {
	svg.select('[data-part="world"]').attr('transform', `translate(${origin.x} ${origin.y + y})`)
	svg.select('[data-part="spin"]').attr('transform', `rotate(${restSpin * degreesPerRadian})`)
	svg.select('[data-part="pencil"]').attr('transform', `rotate(${-opening * degreesPerRadian})`)
	svg.select('[data-part="guide"]').attr('opacity', 0.45 * Math.min(1, opening / restOpening))
}

/**
 * Plays the compass's entrance each time a quarter of it scrolls into view.
 * With reduced motion it simply rests open.
 */
function useCompassEntrance(
	rootRef: RefObject<HTMLDivElement | null>,
	svgRef: RefObject<SVGSVGElement | null>,
	enabled: boolean,
) {
	const reduceMotion = usePrefersReducedMotion()

	useLayoutEffect(() => {
		const root = rootRef.current
		const svgNode = svgRef.current
		if (!root || !svgNode || !enabled) return
		const svg = select(svgNode)

		if (reduceMotion) {
			poseCompass(svg, { opening: COMPASS_GEOMETRY.restOpening, y: 0 })
			return
		}

		let loop: Timer | undefined
		const stop = () => {
			loop?.stop()
			loop = undefined
		}
		const play = () => {
			if (loop) return
			const motion = new CompassMotion()
			poseCompass(svg, motion.pose)
			let previous = performance.now()
			loop = timer(() => {
				const now = performance.now()
				motion.step(
					Math.min(MAX_STEP, Math.max(MIN_STEP, (now - previous) / 1000)),
				)
				previous = now
				poseCompass(svg, motion.pose)
				if (motion.done) loop?.stop()
			})
		}

		poseCompass(svg, new CompassMotion().pose)
		const observer = new IntersectionObserver(
			(entries) =>
				entries.some((entry) => entry.isIntersecting) ? play() : stop(),
			{ threshold: 0.25 },
		)
		observer.observe(root)
		return () => {
			observer.disconnect()
			stop()
		}
	}, [rootRef, svgRef, enabled, reduceMotion])
}

/** A compass that drops in and opens, beside a short label. */
export function CompassFigure({ spec }: { spec: Record<string, unknown> }) {
	const rootRef = useRef<HTMLDivElement>(null)
	const svgRef = useRef<SVGSVGElement>(null)
	const animate = asBoolean(spec.animate) ?? true
	const label = asString(spec.label) ?? DEFAULT_LABEL
	useCompassEntrance(rootRef, svgRef, animate)

	return (
		<Stack ref={rootRef} direction='row' align='center' gap='none' className='gap-3'>
			<CompassDrawing ref={svgRef} animate={animate} />
			{label ? (
				<Text className='whitespace-nowrap text-[1.05rem] leading-[1.7] text-foreground/90'>
					{label}
				</Text>
			) : null}
		</Stack>
	)
}
