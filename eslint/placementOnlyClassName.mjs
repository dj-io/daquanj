// Outside ui/, `className` may only place an element in its parent:
// margin, gap, size, flex or grid placement, position and visibility.
// How an element looks (colour, border, radius, type, padding, motion,
// hover or theme states) belongs to a named ui/ element and its variants.

const BREAKPOINTS = new Set(['sm', 'md', 'lg', 'xl', '2xl'])

// Inside an <svg>, elements are artwork: their classes draw, not style UI.
const ARTWORK = new Set([
	'g', 'path', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'rect',
	'text', 'tspan', 'textPath', 'defs', 'filter', 'mask', 'clipPath', 'use',
	'symbol', 'marker', 'pattern', 'linearGradient', 'radialGradient', 'stop',
])

const PLACEMENT = [
	/^-?m[trblxy]?-/,
	/^(gap|gap-x|gap-y|space-x|space-y)-/,
	/^(w|h|size|min-w|min-h|max-w|max-h|aspect)-/,
	/^(flex-1|flex-auto|flex-none|grow|grow-0|shrink|shrink-0)$/,
	/^(basis|order|self|justify-self|place-self)-/,
	/^(col|row)-(span|start|end)-/,
	/^(static|fixed|absolute|relative|sticky)$/,
	/^-?(inset|inset-x|inset-y|top|right|bottom|left|z)-/,
	/^(hidden|block|inline|inline-block|contents)$/,
]

function isPlacement(token) {
	const parts = token.split(':')
	const utility = parts.pop().replace(/^!/, '')
	if (!parts.every((variant) => BREAKPOINTS.has(variant))) return false
	return PLACEMENT.some((pattern) => pattern.test(utility))
}

// Every string a className expression could produce: literals, template
// parts, and the arguments of cn(...) and conditionals.
function strings(node) {
	if (!node) return []
	switch (node.type) {
		case 'Literal':
			return typeof node.value === 'string' ? [node.value] : []
		case 'TemplateLiteral':
			return node.quasis.map((quasi) => quasi.value.cooked)
		case 'JSXExpressionContainer':
			return strings(node.expression)
		case 'CallExpression':
			return node.arguments.flatMap(strings)
		case 'ConditionalExpression':
			return [...strings(node.consequent), ...strings(node.alternate)]
		case 'LogicalExpression':
			return [...strings(node.left), ...strings(node.right)]
		case 'ArrayExpression':
			return node.elements.flatMap(strings)
		default:
			return []
	}
}

export const placementOnlyClassName = {
	meta: {
		type: 'problem',
		schema: [],
		messages: {
			style:
				'`{{token}}` styles the element. Outside ui/, className only ' +
				'places it; give the look to a named ui/ element or variant.',
		},
	},
	create(context) {
		return {
			JSXAttribute(node) {
				if (!/^(className|[a-z]+ClassName)$/.test(node.name.name)) return
				const tag = node.parent.name
				if (tag.type === 'JSXIdentifier' && ARTWORK.has(tag.name)) return
				if (tag.type === 'JSXIdentifier' && tag.name.startsWith('fe')) return
				const tokens = strings(node.value).flatMap((value) =>
					value.split(/\s+/).filter(Boolean),
				)
				const token = tokens.find((candidate) => !isPlacement(candidate))
				if (token) {
					context.report({ node, messageId: 'style', data: { token } })
				}
			},
		}
	},
}
