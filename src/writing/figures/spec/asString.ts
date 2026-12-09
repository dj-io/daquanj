/** A spec value if it's a string. */
export function asString(value: unknown) {
	return typeof value === 'string' ? value : undefined
}
