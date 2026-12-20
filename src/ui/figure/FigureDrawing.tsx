import type { ReactNode } from 'react'

type FigureDrawingProps = {
	width: number
	height: number
	label: string
	children: ReactNode
}

export function FigureDrawing({
	width,
	height,
	label,
	children,
}: FigureDrawingProps) {
	return (
		<svg
			viewBox={`0 0 ${width} ${height}`}
			role='img'
			aria-label={label}
			className='h-auto w-full overflow-visible font-mono text-[11px]'
		>
			{children}
		</svg>
	)
}
