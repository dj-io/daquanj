import { cn } from '@/ui/cn'

const SIZES = { inherit: '', lg: 'text-lg' }
// The brand colour comes from the variables `brandColors` sets.
const HOVERS = {
	ink: 'hover:text-foreground dark:hover:text-white',
	brand: 'hover:text-(--brand-light) dark:hover:text-(--brand-dark)',
}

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
