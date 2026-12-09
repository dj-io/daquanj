/** A spec value if it's a boolean. */
export function asBoolean(value: unknown) {
	return typeof value === 'boolean' ? value : undefined
}
