import ts from 'typescript'

/**
 * The values a module exports (types aside): `default` for a default export
 * and `re-export` for `export … from`.
 */
export function exportedValues(ast: ts.SourceFile): string[] {
	return ast.statements.flatMap((statement) => {
		if (ts.isExportAssignment(statement)) return ['default']
		if (ts.isExportDeclaration(statement) && !statement.isTypeOnly) {
			return ['re-export']
		}
		if (!isExported(statement)) return []
		if (hasModifier(statement, ts.SyntaxKind.DefaultKeyword)) return ['default']
		if (
			(ts.isFunctionDeclaration(statement) || ts.isClassDeclaration(statement)) &&
			statement.name
		) {
			return [statement.name.text]
		}
		if (ts.isVariableStatement(statement)) {
			return statement.declarationList.declarations.map((declaration) =>
				declaration.name.getText(ast),
			)
		}
		return []
	})
}

function isExported(statement: ts.Statement) {
	return hasModifier(statement, ts.SyntaxKind.ExportKeyword)
}

function hasModifier(statement: ts.Statement, kind: ts.SyntaxKind) {
	const modifiers = ts.canHaveModifiers(statement) ? ts.getModifiers(statement) : []
	return Boolean(modifiers?.some((modifier) => modifier.kind === kind))
}
