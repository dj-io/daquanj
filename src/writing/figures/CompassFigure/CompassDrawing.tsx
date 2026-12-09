import type { Ref } from 'react'
import { COMPASS_GEOMETRY } from '@/writing/figures/CompassFigure/compassGeometry'
import { Artboard } from '@/ui/media/Artboard'

const { degreesPerRadian, leg, markRadius, origin, restOpening, restSpin } =
	COMPASS_GEOMETRY

type CompassDrawingProps = {
	ref: Ref<SVGSVGElement>
	/** Hides the traced circle until the entrance draws it in. */
	animate: boolean
}

/**
 * A drawing compass at rest. Its `data-part` groups are what the entrance
 * moves: the whole (`world`), its lean (`spin`), the pencil leg, the circle.
 */
export function CompassDrawing({ ref, animate }: CompassDrawingProps) {
	return (
		<Artboard
			ref={ref}
			viewBox='0 0 88 96'
			inked
			className='w-28 shrink-0 sm:w-32'

			role='img'
			aria-label='Drawing compass'
		>
			<g data-part='world' transform={`translate(${origin.x} ${origin.y})`}>
				<circle
					data-part='guide'
					r={markRadius}
					fill='none'
					stroke='currentColor'
					strokeWidth='1.15'
					opacity={animate ? 0 : 0.45}
				/>
				<g data-part='spin' transform={`rotate(${restSpin * degreesPerRadian})`}>
					<g
						data-part='hinge'
						transform={`translate(0 ${-leg})`}
						fill='none'
						stroke='currentColor'
						strokeLinecap='round'
						strokeLinejoin='round'
					>
						<rect x='-2.6' y='-14' width='5.2' height='11' rx='1.4' strokeWidth='1.35' />
						<path d='M -3.8 -2 L 0 -4.4 L 3.8 -2 L 2.8 3.2 L 0 5 L -2.8 3.2 Z' strokeWidth='1.4' />
						<circle cx='0' cy='0' r='1.55' strokeWidth='1.15' />
						<line x1='0' y1='4' x2='0' y2='34' strokeWidth='2.35' />
						<circle cx='0' cy='31.5' r='1.7' strokeWidth='1.05' />
						<path d='M -1.3 34 L 0 44 L 1.3 34' strokeWidth='1.25' />
						<g data-part='pencil' transform={`rotate(${-restOpening * degreesPerRadian})`}>
							<line x1='0' y1='4' x2='0' y2='28' strokeWidth='2.35' />
							<circle cx='0' cy='29.5' r='2' strokeWidth='1.15' />
							<path d='M -1.5 32 L -1.5 38.5 L 1.5 38.5 L 1.5 32' strokeWidth='1.2' />
							<line x1='0' y1='38.5' x2='0' y2='44' stroke='var(--blog-accent)' strokeWidth='1.7' />
						</g>
					</g>
				</g>
			</g>
		</Artboard>
	)
}
