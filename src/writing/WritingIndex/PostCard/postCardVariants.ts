/** How a post card is laid out: the big lead card, or a smaller tile. */
export const POST_CARD_VARIANTS = {
	lead: {
		cover: 'aspect-[16/9] sm:aspect-[2/1]',
		coverSizes: '(min-width: 768px) 768px, 100vw',
		body: 'p-5 sm:p-6',
		title: 'text-2xl leading-snug sm:text-[1.65rem]',
		description: 'line-clamp-3 text-sm leading-relaxed',
	},
	tile: {
		cover: 'aspect-[16/10]',
		coverSizes: '(min-width: 768px) 384px, 50vw',
		body: 'p-4 sm:p-5',
		title: 'text-lg leading-snug',
		description: 'line-clamp-2 text-[13px] leading-relaxed',
	},
}

/** A post card's layout. */
export type PostCardVariant = keyof typeof POST_CARD_VARIANTS
