/** A media card's proportions and type, large (a lead) or medium (a tile). */
export const MEDIA_CARD_SIZES = {
	lg: {
		cover: 'aspect-[16/9] sm:aspect-[2/1]',
		body: 'p-5 sm:p-6',
		title: 'text-2xl leading-snug sm:text-[1.65rem]',
		summary: 'line-clamp-3 text-sm leading-relaxed',
	},
	md: {
		cover: 'aspect-[16/10]',
		body: 'p-4 sm:p-5',
		title: 'text-lg leading-snug',
		summary: 'line-clamp-2 text-[13px] leading-relaxed',
	},
}

/** A media card's size. */
export type MediaCardSize = keyof typeof MEDIA_CARD_SIZES
