'use client'

import { Animated } from '@/writing/figures/PaintingFigure/paint/Animated'
import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

type EyeProps = {
	cx: number
	cy: number
	/** The chalk rim, painted on at `delay` ms; `fill` darkens its hollow. */
	socket: { rx: number; ry: number; width: number; delay: number; fill?: string }
	/** The flickering coloured eye inside the socket. */
	iris: { rx: number; ry: number; fill: string }
	/** The pulsing dot at the centre. */
	pupil: { r: number; fill: string }
}

/** A painted eye: a chalk socket, a flickering iris, a pulsing pupil. */
export function Eye({ cx, cy, socket, iris, pupil }: EyeProps) {
	return (
		<>
			<Stroke
				as='ellipse'
				cx={cx}
				cy={cy}
				rx={socket.rx}
				ry={socket.ry}
				stroke={INK.chalk}
				strokeWidth={socket.width}
				fill={socket.fill}
				delay={socket.delay}
			/>
			<Animated
				as='ellipse'
				effect='flicker'
				cx={cx}
				cy={cy}
				rx={iris.rx}
				ry={iris.ry}
				fill={iris.fill}
				stroke='none'
			/>
			<Animated as='circle' effect='pulse' cx={cx} cy={cy} r={pupil.r} fill={pupil.fill} />
		</>
	)
}
