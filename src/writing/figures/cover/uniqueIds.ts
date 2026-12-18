export function uniqueIds(...groups: string[][]) {
	return [...new Set(groups.flat())]
}
