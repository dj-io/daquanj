/** The strings in a spec value, or none if it isn't an array. */
export function asStringArray(value: unknown) {
	if (!Array.isArray(value)) return []
	return value.filter((item): item is string => typeof item === 'string')
}
