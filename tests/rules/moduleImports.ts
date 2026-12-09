import { existsSync } from 'node:fs'
import ts from 'typescript'
import type { SourceFile } from './sourceFiles'

/** One import in a module: what it names, and the repo file it resolves to. */
export type ModuleImport = {
	specifier: string
	resolved?: string
	typeOnly: boolean
}

const ROOT = new URL('../../', import.meta.url).pathname

/** Every static and dynamic import in `file`, resolved through `@/`. */
export function moduleImports(file: SourceFile): ModuleImport[] {
	const found: ModuleImport[] = []
	const visit = (node: ts.Node) => {
		if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
			const specifier = node.moduleSpecifier.text
			const typeOnly = Boolean(node.importClause?.isTypeOnly)
			found.push({ specifier, resolved: resolve(file, specifier), typeOnly })
		}
		if (
			ts.isCallExpression(node) &&
			node.expression.kind === ts.SyntaxKind.ImportKeyword &&
			ts.isStringLiteral(node.arguments[0])
		) {
			const specifier = node.arguments[0].text
			found.push({ specifier, resolved: resolve(file, specifier), typeOnly: false })
		}
		ts.forEachChild(node, visit)
	}
	visit(file.ast)
	return found
}

function resolve(file: SourceFile, specifier: string) {
	const base = specifier.startsWith('@/')
		? `src/${specifier.slice(2)}`
		: specifier.startsWith('.')
			? new URL(specifier, `file:///${file.path}`).pathname.slice(1)
			: undefined
	if (base === undefined) return undefined
	return ['', '.ts', '.tsx']
		.map((extension) => base + extension)
		.find((path) => /\.tsx?$/.test(path) && existsSync(ROOT + path))
}
