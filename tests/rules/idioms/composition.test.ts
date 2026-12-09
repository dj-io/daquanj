import { expect, test } from 'bun:test'
import ts from 'typescript'
import { sourceFiles } from '../sourceFiles'

/** SVG and inline-text tags: artwork and content, never layout. */
const CONTENT_TAGS = new Set([
	'svg', 'g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polygon',
	'polyline', 'text', 'tspan', 'defs', 'stop', 'linearGradient',
	'radialGradient', 'mask', 'clipPath', 'use', 'pattern', 'filter',
	'feTurbulence', 'feDisplacementMap', 'feGaussianBlur', 'feColorMatrix',
	'feComponentTransfer', 'feFuncA', 'feFuncR', 'feFuncG', 'feFuncB',
	'feMerge', 'feMergeNode', 'feBlend', 'feComposite', 'feOffset', 'feFlood',
	'feMorphology', 'feSpecularLighting', 'fePointLight', 'feDiffuseLighting',
	'feDistantLight', 'feTile', 'feImage', 'feConvolveMatrix', 'title',
	'br', 'strong', 'em', 'code',
	// The document root, which Next asks the root layout for, and data.
	'html', 'script',
])

/** Attributes whose strings are geometry, markup or wiring, never copy. */
const TECHNICAL = new Set([
	'd', 'viewBox', 'transform', 'points', 'href', 'src', 'id', 'type', 'role',
	'className', 'sizes', 'rel', 'target', 'fill', 'stroke', 'filter',
	'textAnchor', 'preserveAspectRatio',
])

const components = sourceFiles.filter(({ path }) =>
	path.startsWith('src/') && path.endsWith('.tsx') && !path.startsWith('src/ui/icons/'),
)

function tagName(node: ts.JsxElement | ts.JsxSelfClosingElement) {
	return (ts.isJsxElement(node) ? node.openingElement.tagName : node.tagName).getText()
}

/** Every JSX element and attribute in a file, depth first. */
function walkJsx(node: ts.Node, visit: (node: ts.Node) => void) {
	visit(node)
	ts.forEachChild(node, (child) => walkJsx(child, visit))
}

/** How many words a string holds: runs of two letters or more. */
function wordCount(text: string) {
	return text.trim().split(/\s+/).filter((word) => /[A-Za-z]{2}/.test(word)).length
}

/** A JSX attribute's string, written as `label='…'` or `label={'…'}`. */
function attributeString(node: ts.JsxAttribute) {
	const value = node.initializer
	if (value && ts.isStringLiteral(value)) return value.text
	const inner = value && ts.isJsxExpression(value) ? value.expression : undefined
	const isString = inner &&
		(ts.isStringLiteral(inner) || ts.isNoSubstitutionTemplateLiteral(inner))
	return isString ? inner.text : undefined
}

test('outside ui/, components compose named elements: no raw div, span or other layout tag', () => {
	const offenders = components
		.filter(({ path }) => !path.startsWith('src/ui/'))
		.flatMap(({ path, ast }) => {
			const found: string[] = []
			walkJsx(ast, (node) => {
				if (!ts.isJsxElement(node) && !ts.isJsxSelfClosingElement(node)) return
				const tag = tagName(node)
				const isRaw = /^[a-z][a-zA-Z0-9]*$/.test(tag) && !CONTENT_TAGS.has(tag)
				if (isRaw) found.push(`${path}: <${tag}>`)
			})
			return found
		})
	expect([...new Set(offenders)]).toEqual([])
})

/** The painting's scrawls are drawn, not read: artwork, not copy. */
const isArtwork = (path: string) => path.includes('/PaintingFigure/layers/')

test('components hardcode no copy, in their text or their props: words live in a .ts file beside them', () => {
	const offenders = components.filter(({ path }) => !isArtwork(path)).flatMap(({ path, ast }) => {
		const found: string[] = []
		walkJsx(ast, (node) => {
			if (ts.isJsxText(node) && wordCount(node.text) >= 3) {
				found.push(`${path}: "${node.text.trim()}"`)
			}
			if (!ts.isJsxAttribute(node) || TECHNICAL.has(node.name.getText())) return
			const text = attributeString(node)
			if (text !== undefined && wordCount(text) >= 3) {
				found.push(`${path}: ${node.name.getText()}="${text}"`)
			}
		})
		return found
	})
	expect(offenders).toEqual([])
})

test('components hold no raw colours: a colour is a theme token, or a palette in a .ts file', () => {
	const offenders = components.flatMap(({ path, text }) =>
		[...text.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((match) => `${path}: ${match[0]}`),
	)
	expect(offenders).toEqual([])
})
