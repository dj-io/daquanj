import { expect, test } from 'bun:test'
import { moduleImports } from '../moduleImports'
import { sourceFiles } from '../sourceFiles'

/** src/'s top level: the routes, the design system, and the features. */
const TOP_LEVEL = ['app', 'ui', 'home', 'writing', 'analytics', 'site']

test('src/ holds only the routes, ui/ and the feature modules: no components/, lib/, utils/ or shared/', () => {
	const offenders = [...new Set(
		sourceFiles
			.filter(({ path }) => path.startsWith('src/'))
			.map(({ path }) => path.split('/')[1]),
	)].filter((name) => !TOP_LEVEL.includes(name))
	expect(offenders).toEqual([])
})

test('no two files in a folder differ only by case: macOS would keep one', () => {
	const seen = new Map<string, string>()
	const offenders = sourceFiles.flatMap(({ path }) => {
		const key = path.toLowerCase()
		const other = seen.get(key)
		seen.set(key, path)
		return other ? [`${other} and ${path}`] : []
	})
	expect(offenders).toEqual([])
})

test('every module is reachable from a route or a test: nothing is dead', () => {
	const entries = sourceFiles
		.map(({ path }) => path)
		.filter((path) => path.startsWith('src/app/') || path.startsWith('tests/'))
	const importsOf = new Map(
		sourceFiles.map((file) => [file.path, moduleImports(file)]),
	)
	const seen = new Set(entries)
	const queue = [...entries]
	while (queue.length) {
		for (const { resolved } of importsOf.get(queue.pop()!) ?? []) {
			if (resolved && !seen.has(resolved)) {
				seen.add(resolved)
				queue.push(resolved)
			}
		}
	}
	const dead = sourceFiles.map(({ path }) => path).filter((path) => !seen.has(path))
	expect(dead).toEqual([])
})
