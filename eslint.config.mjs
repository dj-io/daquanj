import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'
import { placementOnlyClassName } from './eslint/placementOnlyClassName.mjs'

const FEATURES = ['home', 'writing', 'analytics', 'site']

// DOM elements only primitives in ui/ may style. SVG internals are artwork.
const STYLED_ELEMENTS = [
	'div', 'span', 'p', 'section', 'article', 'aside', 'header', 'footer',
	'main', 'nav', 'ul', 'ol', 'li', 'a', 'button', 'h1', 'h2', 'h3', 'h4',
	'h5', 'h6', 'figure', 'figcaption', 'blockquote', 'pre', 'code', 'table',
	'thead', 'tbody', 'tr', 'th', 'td', 'form', 'label', 'input', 'textarea',
	'img', 'strong', 'em', 'hr', 'time', 'small',
]

const relativeImports = {
	regex: '^\\.{1,2}/',
	message: 'Import by the @/ alias inside src/.',
}

const appImports = {
	group: ['@/app/*'],
	message: 'Feature modules and ui/ never import app/.',
}

// A feature may read another feature's data, never its components
// (PascalCase files). Only ui/ components are shared.
function otherFeatureComponents(feature) {
	const others = FEATURES.filter((name) => name !== feature).join('|')
	return {
		regex: `^@/(${others})/(.*/)?[A-Z][^/]*$`,
		caseSensitive: true,
		// Types are PascalCase too; sharing a type is reading a model.
		allowTypeImports: true,
		message: 'Share components through ui/, not another feature.',
	}
}

const eslintConfig = [
	...nextVitals,
	...nextTypescript,
	{
		ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts'],
	},
	{
		files: ['src/**/*.{ts,tsx}'],
		rules: {
			'no-restricted-imports': 'off',
			'@typescript-eslint/no-restricted-imports': [
				'error',
				{ patterns: [relativeImports] },
			],
		},
	},
	...FEATURES.map((feature) => ({
		files: [`src/${feature}/**/*.{ts,tsx}`],
		rules: {
			'@typescript-eslint/no-restricted-imports': [
				'error',
				{
					patterns: [
						relativeImports,
						appImports,
						otherFeatureComponents(feature),
					],
				},
			],
		},
	})),
	{
		files: ['src/ui/**/*.{ts,tsx}'],
		rules: {
			'@typescript-eslint/no-restricted-imports': [
				'error',
				{
					patterns: [
						relativeImports,
						appImports,
						{
							group: FEATURES.map((name) => `@/${name}/*`),
							message: 'ui/ knows nothing about the site.',
						},
					],
				},
			],
		},
	},
	{
		files: ['src/**/*.tsx'],
		ignores: ['src/ui/**'],
		plugins: {
			local: { rules: { 'placement-only-classname': placementOnlyClassName } },
		},
		rules: {
			'local/placement-only-classname': 'error',
			'react/forbid-dom-props': [
				'error',
				{
					forbid: ['className', 'style'].map((propName) => ({
						propName,
						disallowedFor: STYLED_ELEMENTS,
						message:
							'Style DOM elements in a ui/ primitive; compose ' +
							'named components here.',
					})),
				},
			],
		},
	},
]

eslintConfig.push({
	// Vendored shadcn: kept as upstream (plus popover's hover-to-open), so
	// the shadcn CLI can update it. Fix upstream rather than here.
	files: ['src/ui/shadcn/**'],
	rules: { 'react-hooks/immutability': 'off' },
})

eslintConfig.push({
	// The painting's paint kit is its artwork's own primitive layer: its
	// elements are SVG shapes, and their classes start CSS paint effects.
	files: ['src/writing/figures/PaintingFigure/paint/**'],
	rules: { 'local/placement-only-classname': 'off' },
})

export default eslintConfig
