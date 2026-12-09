import type { BlogFigures } from '@/writing/figures/model/FigureRecord'
import { FIGURE_ID_PATTERN } from '@/writing/figures/model/figureIdPattern'
import { isRenderableFigureKind } from '@/writing/figures/model/isRenderableFigureKind'

/** Reads and checks a post's `figures`. Throws on anything malformed. */
export function parseFiguresFile(slug: string, data: unknown): BlogFigures {
	if (data == null) return {}
	if (typeof data !== 'object') {
		throw new Error(`Post "${slug}" figure JSON must be an object`)
	}

	const record = data as { figures?: unknown }
	if (record.figures == null) return {}
	if (typeof record.figures !== 'object' || Array.isArray(record.figures)) {
		throw new Error(`Post "${slug}" figure JSON must have a figures object`)
	}

	const figures: BlogFigures = {}
	const entries = Object.entries(record.figures as Record<string, unknown>)
	for (const [id, value] of entries) {
		figures[id] = parseFigure(slug, id, value)
	}
	return figures
}

function parseFigure(slug: string, id: string, value: unknown) {
	function fail(problem: string): never {
		throw new Error(`Post "${slug}" figure "${id}" ${problem}`)
	}
	if (!value || typeof value !== 'object') fail('must be an object')

	const { kind, spec } = value as { kind?: unknown; spec?: unknown }
	if (typeof kind !== 'string' || !kind.trim()) fail('is missing a kind')
	if (!FIGURE_ID_PATTERN.test(id)) fail('has an invalid id')
	if (!isRenderableFigureKind(kind)) fail(`has unsupported kind "${kind}"`)
	if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
		fail('is missing a spec object')
	}

	return { kind, spec: spec as Record<string, unknown> }
}
