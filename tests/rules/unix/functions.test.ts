import { expect, test } from 'bun:test'
import ts from 'typescript'
import { sourceFiles } from '../sourceFiles'

const MAX_LINES = 50

type Body = ts.FunctionLikeDeclaration & { body: ts.Block }

function hasBlock(node: ts.Node): node is Body {
	const isFunction = ts.isFunctionDeclaration(node) || ts.isArrowFunction(node) ||
		ts.isFunctionExpression(node) || ts.isMethodDeclaration(node)
	return isFunction && node.body !== undefined && ts.isBlock(node.body)
}

test(`no function body runs past ${MAX_LINES} lines: one that does is doing several things`, () => {
	const offenders = sourceFiles
		.filter(({ path }) => path.startsWith('src/') && !path.startsWith('src/ui/icons/'))
		.flatMap(({ path, ast }) => {
			const found: string[] = []
			const lineOf = (position: number) => ast.getLineAndCharacterOfPosition(position).line
			const visit = (node: ts.Node) => {
				if (hasBlock(node)) {
					const lines = lineOf(node.body.getEnd()) - lineOf(node.body.getStart()) - 1
					if (lines > MAX_LINES) {
						found.push(`${path}:${lineOf(node.getStart()) + 1} (${lines} lines)`)
					}
				}
				ts.forEachChild(node, visit)
			}
			visit(ast)
			return found
		})
	expect(offenders).toEqual([])
})
