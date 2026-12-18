import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

const colorStyles = {
	apollo: 'bg-apollo',
	contrast: 'bg-black dark:bg-white',
}

export function Swatch({ color }: { color: keyof typeof colorStyles }) {
	return <Box className={cn('h-3 w-3 rounded-xs transition-colors', colorStyles[color])} />
}
