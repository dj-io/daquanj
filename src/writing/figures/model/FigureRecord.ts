export type FigureRecord = {
	kind: string
	spec: Record<string, unknown>
}

export type BlogFigures = Record<string, FigureRecord>
