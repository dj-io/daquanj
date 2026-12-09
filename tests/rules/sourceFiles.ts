import { readFileSync } from 'node:fs'
import { Glob } from 'bun'
import ts from 'typescript'

/** A source file the rules read: its repo path, text and syntax tree. */
export type SourceFile = {
	path: string
	text: string
	ast: ts.SourceFile
	client: boolean
}

const ROOT = new URL('../../', import.meta.url).pathname

/**
 * Every TypeScript file in src/ and tests/, parsed once. Vendored shadcn
 * keeps its upstream shape, so the rules leave it out.
 */
export const sourceFiles: ReadonlyArray<SourceFile> = [
	...new Glob('{src,tests}/**/*.{ts,tsx}').scanSync(ROOT),
]
	.filter((path) => !path.endsWith('.d.ts'))
	.filter((path) => !path.startsWith('src/ui/shadcn/'))
	.sort()
	.map((path) => {
		const text = readFileSync(ROOT + path, 'utf8')
		const kind = path.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
		const ast = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, kind)
		return { path, text, ast, client: /^['"]use client['"]/.test(text) }
	})
