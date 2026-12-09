/** Ids in order of first appearance, duplicates dropped. */
export function uniqueIds(...groups: string[][]) {
	return [...new Set(groups.flat())]
}
