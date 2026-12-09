'use client'

import { useRef, useLayoutEffect, type RefObject } from 'react'
import { cn } from '@/ui/cn'
import { asBoolean } from '@/writing/figures/spec/asBoolean'
import { BoxAndPyramid } from '@/writing/figures/PaintingFigure/layers/BoxAndPyramid/BoxAndPyramid'
import { Canvas } from '@/writing/figures/PaintingFigure/layers/Canvas'
import { Crown } from '@/writing/figures/PaintingFigure/layers/Crown/Crown'
import { Hieroglyphs } from '@/writing/figures/PaintingFigure/layers/Hieroglyphs'
import { ImpastoSwipes } from '@/writing/figures/PaintingFigure/layers/ImpastoSwipes'
import { Mask } from '@/writing/figures/PaintingFigure/layers/Mask/Mask'
import { Palimpsest } from '@/writing/figures/PaintingFigure/layers/Palimpsest/Palimpsest'
import { ScrawledLabels } from '@/writing/figures/PaintingFigure/layers/ScrawledLabels'
import { Skull } from '@/writing/figures/PaintingFigure/layers/Skull/Skull'
import { Underdrawing } from '@/writing/figures/PaintingFigure/layers/Underdrawing'
import { paintKitContext } from '@/writing/figures/PaintingFigure/paint/paintKitContext'
import { PaintingFilters } from '@/writing/figures/PaintingFigure/PaintingFilters'
import { easeCubicOut, select } from 'd3'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import type { PaintKit } from '@/writing/figures/PaintingFigure/PaintKit'
import { Permanent_Marker } from 'next/font/google'
import { Artboard } from '@/ui/media/Artboard'

type PaintingFigureProps = {
	spec: Record<string, unknown>
	/** Unique on the page; the figure's filters are named for it. */
	id?: string
}

// How long each stroke takes to draw, and each shape to fade in, in ms.
const STROKE_MS = 1850
const REVEAL_MS = 900

/** The marker hand the painting's labels are scrawled in. */
const scrawlFont = Permanent_Marker({
	weight: '400',
	subsets: ['latin'],
	display: 'swap',
})

// A layer's `animationDelay`, in ms; 0 if it has none.
function delayOf(node: Element) {
	const ms = Number.parseFloat((node as SVGElement).style.animationDelay)
	return Number.isFinite(ms) ? ms : 0
}

/**
 * Paints the picture in the first time it scrolls into view: strokes draw
 * on and shapes fade in, each after its own `animationDelay`. With reduced
 * motion it's shown finished.
 */
function usePaintEntrance(
	svgRef: RefObject<SVGSVGElement | null>,
	animate: boolean,
) {
	const reduceMotion = usePrefersReducedMotion()

	useLayoutEffect(() => {
		const svg = svgRef.current
		if (!svg || !animate || reduceMotion) return

		const root = select(svg)
		const strokes = root.selectAll<SVGGeometryElement, unknown>('.paint-stroke')
		const reveals = root.selectAll<SVGElement, unknown>('.paint-reveal')
		strokes.style('stroke-dasharray', 1).style('stroke-dashoffset', 1)
		reveals.style('opacity', 0)

		const play = () => {
			strokes.each(function () {
				select(this)
					.transition()
					.delay(delayOf(this))
					.duration(STROKE_MS)
					.ease(easeCubicOut)
					.style('stroke-dashoffset', 0)
			})
			reveals.each(function () {
				select(this)
					.transition()
					.delay(delayOf(this))
					.duration(REVEAL_MS)
					.ease(easeCubicOut)
					.style('opacity', 1)
			})
		}

		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return
				observer.disconnect()
				play()
			},
			{ threshold: 0.05 },
		)
		observer.observe(svg)
		return () => {
			observer.disconnect()
			strokes.interrupt()
			reveals.interrupt()
		}
	}, [svgRef, animate, reduceMotion])
}

function filterId(id: string, name: string) {
	return `${id.replace(/[^a-zA-Z0-9_-]+/g, '-')}-${name}`
}

/**
 * The kit for one painting. `id` keeps its filter ids apart from any other
 * painting on the page (a post's figure and its card can share a page).
 */
function buildPaintKit(id: string, animate: boolean): PaintKit {
	return {
		animate,
		draw: animate ? 'paint-stroke' : undefined,
		reveal: animate ? 'paint-reveal' : undefined,
		wait: (ms) => (animate ? { animationDelay: `${ms}ms` } : undefined),
		grain: filterId(id, 'grain'),
		stick: filterId(id, 'stick'),
		impasto: filterId(id, 'impasto'),
		glow: filterId(id, 'glow'),
	}
}

/**
 * A neo-expressionist painting drawn in SVG, layer over layer, that paints
 * itself in when it scrolls into view.
 */
export function PaintingFigure({ spec, id = 'painting' }: PaintingFigureProps) {
	const svgRef = useRef<SVGSVGElement>(null)
	const kit = buildPaintKit(id, asBoolean(spec.animate) ?? true)
	usePaintEntrance(svgRef, kit.animate)

	return (
		<paintKitContext.Provider value={kit}>
		<Artboard
			ref={svgRef}
			viewBox='0 0 800 820'
			className={cn(scrawlFont.className, 'w-full')}
			aria-hidden
		>
			<PaintingFilters />
			<Canvas />
			<g
				fill='none'
				strokeLinecap='round'
				strokeLinejoin='round'
				filter={`url(#${kit.stick})`}
			>
				<ImpastoSwipes />
				<Underdrawing />
				<Skull />
				<Mask />
				<BoxAndPyramid />
				<Crown />
				<Palimpsest />
				<Hieroglyphs />
			</g>
			<ScrawledLabels />
		</Artboard>
		</paintKitContext.Provider>
	)
}
