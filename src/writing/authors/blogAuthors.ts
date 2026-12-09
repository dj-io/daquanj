/** Someone who writes here. */
export type BlogAuthor = {
	id: string
	name: string
	initial: string
	url?: string
	image?: string
}

/** Everyone who writes here, by id. */
export const BLOG_AUTHORS = {
	'daquan-johnson': {
		id: 'daquan-johnson',
		name: "Da'Quan Johnson",
		url: 'https://x.com/djdoesproduct',
		initial: 'D',
		image: '/images/gleam_crypto_punk.jpg',
	},
} as const satisfies Record<string, BlogAuthor>

/** An author's id. */
export type BlogAuthorId = keyof typeof BLOG_AUTHORS
