export type NavLink = {
	name: string
	url: string
	handle: string
	// Served by this site: opens in place and can be the active page.
	internal?: boolean
}
