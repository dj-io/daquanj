'use client'

import dynamic from 'next/dynamic'
import type { FigureRecord } from '@/writing/figures/model/FigureRecord'
import { AlgorithmFigure } from '@/writing/figures/AlgorithmFigure/AlgorithmFigure'
import { ImageFigure } from '@/writing/figures/ImageFigure/ImageFigure'
import { PaintingFigure } from '@/writing/figures/PaintingFigure/PaintingFigure'
import { StatGridFigure } from '@/writing/figures/StatGridFigure/StatGridFigure'

// The interactive figures carry their own libraries (recharts, d3), so each
// is split into its own chunk: a post loads only the ones it draws. They
// still render on the server. The split needs a client module: a server
// component's dynamic import ships the chunk with the page anyway.
const ChartFigure = dynamic(() =>
	import('@/writing/figures/ChartFigure/ChartFigure').then((module) => module.ChartFigure),
)
const CompassFigure = dynamic(() =>
	import('@/writing/figures/CompassFigure/CompassFigure').then((module) => module.CompassFigure),
)
const TableFigure = dynamic(() =>
	import('@/writing/figures/TableFigure/TableFigure').then((module) => module.TableFigure),
)

type FigureVizProps = {
	id: string
	record: FigureRecord
	priority?: boolean
}

/** The drawing for a figure's kind. Throws for a kind it can't draw. */
export function FigureViz({ id, record, priority }: FigureVizProps) {
	switch (record.kind) {
		case 'painting':
			return <PaintingFigure id={id} spec={record.spec} />
		case 'compass':
			return <CompassFigure spec={record.spec} />
		case 'image':
			return <ImageFigure spec={record.spec} priority={priority} />
		case 'chart':
			return <ChartFigure spec={record.spec} />
		case 'table':
			return <TableFigure spec={record.spec} />
		case 'algorithm':
			return <AlgorithmFigure spec={record.spec} />
		case 'stat-grid':
			return <StatGridFigure spec={record.spec} />
		default:
			throw new Error(`Unsupported figure kind "${record.kind}"`)
	}
}
