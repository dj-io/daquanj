/**
 * The statement the hero turns to when a visitor asks to talk: the `#`
 * that shows it, the address it gives (set `NEXT_PUBLIC_CONTACT_EMAIL` to
 * publish one), and its words.
 */
export const HERO_EMAIL_COPY = {
	slug: 'contact',
	address: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
	title: 'Let’s talk.',
	before: 'Write to ',
	between: ' or ',
	copy: 'copy it',
	copied: 'copied',
	after: '.',
}
