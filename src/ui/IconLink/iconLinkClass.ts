import { cn } from '@/ui/cn'

const SIZES = { inherit: '', lg: 'text-lg' }

export function iconLinkClass(size: keyof typeof SIZES, lit: boolean) {
	return cn(
		'flex items-center gap-2 transition-colors duration-300',
		SIZES[size],
		lit ? 'text-foreground' : 'text-link',
		'hover:text-(--brand-light) dark:hover:text-(--brand-dark)',
	)
}
