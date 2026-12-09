import type { FigureRecord } from '@/writing/figures/model/FigureRecord'
import { AlgorithmFigure } from '@/writing/figures/AlgorithmFigure/AlgorithmFigure'
import { ChartFigure } from '@/writing/figures/ChartFigure/ChartFigure'
import { CompassFigure } from '@/writing/figures/CompassFigure/CompassFigure'
import { ImageFigure } from '@/writing/figures/ImageFigure/ImageFigure'
import { PaintingFigure } from '@/writing/figures/PaintingFigure/PaintingFigure'
import { StatGridFigure } from '@/writing/figures/StatGridFigure/StatGridFigure'
import { TableFigure } from '@/writing/figures/TableFigure/TableFigure'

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
