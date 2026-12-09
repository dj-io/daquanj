import { expect, test } from 'bun:test'
import ts from 'typescript'
import { sourceFiles } from '../sourceFiles'

function isExported(statement: ts.Statement) {
	return ts.canHaveModifiers(statement) &&
		Boolean(ts.getModifiers(statement)?.some(
			(modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
		))
}

test('everything a caller sees has a JSDoc: each exported function, component, hook and constant', () => {
	const offenders = sourceFiles
		.filter(({ path }) => path.startsWith('src/') && !path.startsWith('src/app/'))
		.flatMap(({ path, ast }) =>
			ast.statements
				.filter((statement) =>
					isExported(statement) &&
					(ts.isFunctionDeclaration(statement) || ts.isVariableStatement(statement)),
				)
				.filter((statement) => ts.getJSDocCommentsAndTags(statement).length === 0)
				.map((statement) => {
					const name = ts.isVariableStatement(statement)
						? statement.declarationList.declarations[0].name.getText(ast)
						: (statement as ts.FunctionDeclaration).name?.text
					return `${path}: ${name}`
				}),
		)
	expect(offenders).toEqual([])
})
