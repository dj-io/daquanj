import { expect, test } from 'bun:test'
import ts from 'typescript'
import { sourceFiles } from '../sourceFiles'

function isExported(statement: ts.Statement) {
	return ts.canHaveModifiers(statement) &&
		Boolean(ts.getModifiers(statement)?.some(
			(modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
		))
}

/** An unexported function declaration's name: a helper. */
function helperName(statement: ts.Statement) {
	return ts.isFunctionDeclaration(statement) && !isExported(statement)
		? statement.name?.text
		: undefined
}

/**
 * A plain function export's name: not a component (PascalCase) nor a hook
 * (`useX`), which build up to their export instead. Next's route names
 * (`GET`, `generateMetadata`) are plain functions too.
 */
function plainFunctionExport(statement: ts.Statement) {
	const declaration = ts.isVariableStatement(statement)
		? statement.declarationList.declarations[0]
		: undefined
	const isFunction = ts.isFunctionDeclaration(statement) ||
		isFunctionValue(declaration?.initializer)
	const name = ts.isFunctionDeclaration(statement)
		? statement.name?.text
		: declaration && ts.isIdentifier(declaration.name) ? declaration.name.text : undefined
	if (!isFunction || !name || ts.isFunctionDeclaration(statement) && isDefault(statement)) {
		return undefined
	}
	const isComponent = /^[A-Z][a-z]/.test(name)
	return isComponent || /^use[A-Z]/.test(name) ? undefined : name
}

/** A function, perhaps wrapped once: `cache(() => …)` is still one. */
function isFunctionValue(node?: ts.Expression): boolean {
	if (!node) return false
	if (ts.isArrowFunction(node) || ts.isFunctionExpression(node)) return true
	return ts.isCallExpression(node) && node.arguments.some(
		(argument) => ts.isArrowFunction(argument) || ts.isFunctionExpression(argument),
	)
}

function isDefault(statement: ts.Statement) {
	return Boolean(ts.getModifiers(statement as ts.FunctionDeclaration)?.some(
		(modifier) => modifier.kind === ts.SyntaxKind.DefaultKeyword,
	))
}

/** Whether `node` mentions the identifier `name` anywhere. */
function mentions(node: ts.Node, name: string): boolean {
	if (ts.isIdentifier(node)) return node.text === name
	return Boolean(ts.forEachChild(node, (child) => mentions(child, name) || undefined))
}

/** The helpers out of place in a module, by `<file-order>`. */
function misplacedHelpers(path: string, ast: ts.SourceFile): string[] {
	const statements = [...ast.statements]
	const exportAt = statements.findIndex((statement) =>
		isExported(statement) &&
		(ts.isFunctionDeclaration(statement) || ts.isVariableStatement(statement)),
	)
	if (exportAt < 0) return []
	if (!plainFunctionExport(statements[exportAt])) {
		return statements.slice(exportAt + 1).flatMap((statement) => {
			const name = helperName(statement)
			return name ? [`${path}: ${name} is below the export`] : []
		})
	}
	return statements.flatMap((statement, index) => {
		const name = helperName(statement)
		if (!name) return []
		if (index < exportAt) return [`${path}: ${name} is above the export`]
		const firstCaller = statements.findIndex((other, at) =>
			at !== index &&
			(isExported(other) || helperName(other)) &&
			mentions(other, name),
		)
		return firstCaller > index ? [`${path}: ${name} is above its first caller`] : []
	})
}

test('a module exporting a plain function opens with it, each helper below its first caller (stepdown); a component or hook comes last, its helpers above it', () => {
	const offenders = sourceFiles
		.filter(({ path }) => path.startsWith('src/'))
		.flatMap(({ path, ast }) => misplacedHelpers(path, ast))
	expect(offenders).toEqual([])
})
