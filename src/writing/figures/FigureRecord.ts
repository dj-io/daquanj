/** A figure from a post's JSON: its kind, and the spec that kind reads. */
export type FigureRecord = {
	kind: string
	spec: Record<string, unknown>
}

/** A post's figures, by id. */
export type BlogFigures = Record<string, FigureRecord>
