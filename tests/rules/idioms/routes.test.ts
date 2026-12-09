import { expect, test } from 'bun:test'
import ts from 'typescript'
import { exportedValues } from '../exportedValues'
import { sourceFiles } from '../sourceFiles'

/** The names Next reads from a route file. */
const NEXT_EXPORTS = new Set([
	'default', 'metadata', 'viewport', 'generateMetadata', 'generateViewport',
	'generateStaticParams', 'dynamic', 'dynamicParams', 'revalidate',
	'GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS',
])

/** Next's file conventions; anything else in app/ sits beside a route. */
const ROUTE_FILE = /\/(page|layout|route|not-found|error|loading|template|default|robots|sitemap|icon|opengraph-image)\.tsx?$/

const routes = sourceFiles.filter(({ path }) => ROUTE_FILE.test(path))

function isExported(statement: ts.Statement) {
	return ts.canHaveModifiers(statement) &&
		Boolean(ts.getModifiers(statement)?.some(
			(modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
		))
}

function isDocumented(statement: ts.Statement) {
	if (ts.getJSDocCommentsAndTags(statement).length) return true
	return ts.isVariableStatement(statement) &&
		ts.getJSDocCommentsAndTags(statement.declarationList.declarations[0]).length > 0
}

test('a route file exports only what Next reads from it', () => {
	const offenders = routes.flatMap(({ path, ast }) =>
		exportedValues(ast)
			.filter((name) => !NEXT_EXPORTS.has(name))
			.map((name) => `${path}: ${name}`),
	)
	expect(offenders).toEqual([])
})

test('each thing a route file exports says, in a JSDoc, what it gives Next', () => {
	const offenders = routes.flatMap(({ path, ast }) =>
		ast.statements
			.filter((statement) => isExported(statement) && !isDocumented(statement))
			.map((statement) => `${path}: ${statement.getText(ast).split(/[=({]/)[0].trim()}`),
	)
	expect(offenders).toEqual([])
})

test('routes stay on the server: no "use client" in app/', () => {
	const offenders = sourceFiles
		.filter(({ path, client }) => path.startsWith('src/app/') && client)
		.map(({ path }) => path)
	expect(offenders).toEqual([])
})
