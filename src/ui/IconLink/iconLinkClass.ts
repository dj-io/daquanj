import { cn } from '@/ui/cn'

const SIZES = { inherit: '', lg: 'text-lg' }
// What the pointer lights it in: the page's ink, or the brand colour set
// by `brandColors`.
const HOVERS = {
	ink: 'hover:text-foreground dark:hover:text-white',
	brand: 'hover:text-(--brand-light) dark:hover:text-(--brand-dark)',
}

/** How an icon and handle look as a link: lit while it's current. */
export function iconLinkClass(
	size: keyof typeof SIZES,
	lit: boolean,
	hover: keyof typeof HOVERS = 'ink',
) {
	return cn(
		'flex items-center gap-2 transition-colors duration-300',
		SIZES[size],
		lit ? 'text-foreground' : 'text-link',
		HOVERS[hover],
	)
}
