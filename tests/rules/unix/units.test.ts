import { expect, test } from 'bun:test'
import ts from 'typescript'
import { exportedValues } from '../exportedValues'
import { sourceFiles } from '../sourceFiles'

const MAX_LINES = 300

/** Files whose shape Next or the test runner sets, not these rules. */
const isRoute = (path: string) => path.startsWith('src/app/')
const isTest = (path: string) => /\.(spec|test)\.ts$/.test(path)
/** Brand marks are artwork, drawn and exported as given. */
const isIcon = (path: string) => path.startsWith('src/ui/icons/')
const conventional = (path: string) => isRoute(path) || isTest(path) || isIcon(path)

const baseName = (path: string) => path.split('/').pop()!.replace(/\.tsx?$/, '')
/** `PROJECT_LINKS` lives in `projectLinks`. */
const camelOf = (constant: string) =>
	constant.toLowerCase().replace(/_([a-z0-9])/g, (_, letter: string) => letter.toUpperCase())

function isExported(statement: ts.Statement) {
	return ts.canHaveModifiers(statement) &&
		Boolean(ts.getModifiers(statement)?.some(
			(modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
		))
}

test('every module exports one thing: a component, hook, function or data object', () => {
	const offenders = sourceFiles
		.filter(({ path }) => !conventional(path))
		.map(({ path, ast }) => ({ path, exports: exportedValues(ast) }))
		.filter(({ exports }) => exports.length > 1)
		.map(({ path, exports }) => `${path}: ${exports.join(', ')}`)
	expect(offenders).toEqual([])
})

test('a module is named exactly as its export: a constant in its camelCase name, a lone type under its own name', () => {
	const offenders = sourceFiles
		.filter(({ path }) => !conventional(path))
		.flatMap(({ path, ast }) => {
			const file = baseName(path)
			const [name] = exportedValues(ast)
			if (name === 'default') return [`${path}: default export`]
			if (!name) {
				const types = ast.statements.filter((statement) =>
					(ts.isTypeAliasDeclaration(statement) || ts.isInterfaceDeclaration(statement)) &&
					isExported(statement),
				) as Array<ts.TypeAliasDeclaration | ts.InterfaceDeclaration>
				const named = types.length === 1 ? types[0].name.text : undefined
				const fits = named ? file === named : /^[a-z][a-zA-Z0-9]*$/.test(file)
				return fits ? [] : [`${path}: types-only module misnamed`]
			}
			const allCaps = /^[A-Z][A-Z0-9_]+$/.test(name)
			const fits = allCaps ? file === camelOf(name) : file === name
			return fits ? [] : [`${path}: exports ${name}`]
		})
	expect(offenders).toEqual([])
})

test('names are camelCase or PascalCase: no kebab-case, no snake_case', () => {
	const offenders = sourceFiles
		.filter(({ path }) => !isRoute(path))
		.filter(({ path }) => !/^[a-zA-Z][a-zA-Z0-9]*(\.spec|\.test)?$/.test(baseName(path)))
		.map(({ path }) => path)
	expect(offenders).toEqual([])
})

test("a folder named for a component it holds (Hero/Hero.tsx), or for the kit its components share (DataTable/DataTableRow.tsx), is PascalCase; every other folder is camelCase", () => {
	const folders = new Set(sourceFiles.flatMap(({ path }) =>
		path.split('/').slice(0, -1).map((_, index, segments) =>
			segments.slice(0, index + 1).join('/'),
		),
	))
	const offenders = [...folders]
		.filter((folder) => !folder.startsWith('src/app'))
		.filter((folder) => {
			const name = folder.split('/').pop()!
			const component = `${folder}/${name[0].toUpperCase()}${name.slice(1)}.tsx`
			const components = sourceFiles
				.map(({ path }) => path)
				.filter((path) => path.startsWith(`${folder}/`) && /^[A-Z]\w*\.tsx$/.test(path.slice(folder.length + 1)))
			const isKit = components.length > 0 &&
				components.every((path) => path.slice(folder.length + 1).startsWith(name))
			const holdsIt = components.includes(component) || isKit
			const isFeature = /^src\/[^/]+$/.test(folder)
			return holdsIt && !isFeature
				? !/^[A-Z]/.test(name)
				: !/^[a-z][a-zA-Z0-9]*$/.test(name)
		})
	expect(offenders).toEqual([])
})

test('a module defines one unit: at most one component, exported or not', () => {
	const isComponent = (statement: ts.Statement) =>
		(ts.isFunctionDeclaration(statement) && /^[A-Z]/.test(statement.name?.text ?? '')) ||
		(ts.isVariableStatement(statement) &&
			statement.declarationList.declarations.some((declaration) =>
				ts.isIdentifier(declaration.name) &&
				/^[A-Z][a-z]/.test(declaration.name.text) &&
				declaration.initializer !== undefined &&
				(ts.isArrowFunction(declaration.initializer) ||
					ts.isFunctionExpression(declaration.initializer)),
			))
	const offenders = sourceFiles
		.filter(({ path }) => !isTest(path))
		.map(({ path, ast }) => ({ path, units: ast.statements.filter(isComponent).length }))
		.filter(({ units }) => units > 1)
		.map(({ path, units }) => `${path}: ${units} components`)
	expect(offenders).toEqual([])
})

test(`no module grows past ${MAX_LINES} lines: one that does has a second concern`, () => {
	const offenders = sourceFiles
		.map(({ path, text }) => ({ path, lines: text.split('\n').length }))
		.filter(({ lines }) => lines > MAX_LINES)
		.map(({ path, lines }) => `${path}: ${lines} lines`)
	expect(offenders).toEqual([])
})

test('no module is sectioned with divider comments: its sections are modules', () => {
	const offenders = sourceFiles
		.filter(({ text }) => /^\s*(\/\/|\/\*+|\*)\s*[-=*#]{4,}/m.test(text))
		.map(({ path }) => path)
	expect(offenders).toEqual([])
})
