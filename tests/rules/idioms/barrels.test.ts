import { expect, test } from 'bun:test'
import ts from 'typescript'
import { sourceFiles } from '../sourceFiles'

/** Route files may alias a shared function under a name Next reads. */
const isRoute = (path: string) => path.startsWith('src/app/')

function lineOf(ast: ts.SourceFile, node: ts.Node) {
	return ast.getLineAndCharacterOfPosition(node.getStart()).line + 1
}

/** The names a module imports. */
function importedNames(ast: ts.SourceFile) {
	const names = new Set<string>()
	for (const statement of ast.statements) {
		const clause = ts.isImportDeclaration(statement) ? statement.importClause : undefined
		if (!clause) continue
		if (clause.name) names.add(clause.name.text)
		const bindings = clause.namedBindings
		if (bindings && ts.isNamespaceImport(bindings)) names.add(bindings.name.text)
		if (bindings && ts.isNamedImports(bindings)) {
			for (const element of bindings.elements) names.add(element.name.text)
		}
	}
	return names
}

test('there are no index modules: a folder is not a module', () => {
	const offenders = sourceFiles
		.filter(({ path }) => /(^|\/)index\.tsx?$/.test(path))
		.map(({ path }) => path)
	expect(offenders).toEqual([])
})

test('nothing is re-exported: no `export … from`, and no export lists (`export { a, b }`)', () => {
	const offenders = sourceFiles.flatMap(({ path, ast }) =>
		ast.statements
			.filter(ts.isExportDeclaration)
			.map((statement) => `${path}:${lineOf(ast, statement)}`),
	)
	expect(offenders).toEqual([])
})

test('nothing imported is exported again under a new name, outside a route aliasing a Next name', () => {
	const offenders = sourceFiles
		.filter(({ path }) => !isRoute(path))
		.flatMap(({ path, ast }) => {
			const imported = importedNames(ast)
			const isImported = (expression?: ts.Expression) =>
				Boolean(expression && ts.isIdentifier(expression) && imported.has(expression.text))
			return ast.statements.flatMap((statement) => {
				if (ts.isExportAssignment(statement) && isImported(statement.expression)) {
					return [`${path}:${lineOf(ast, statement)}`]
				}
				const exported = ts.canHaveModifiers(statement) &&
					ts.getModifiers(statement)?.some(
						(modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
					)
				if (!exported || !ts.isVariableStatement(statement)) return []
				return statement.declarationList.declarations
					.filter((declaration) => isImported(declaration.initializer))
					.map((declaration) => `${path}:${lineOf(ast, declaration)}`)
			})
		})
	expect(offenders).toEqual([])
})
