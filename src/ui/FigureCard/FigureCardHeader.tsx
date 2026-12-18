import { cn } from '@/ui/cn'
import { CardHeader, CardTitle } from '@/ui/shadcn/card'

const variantStyles = {
	ruled: { header: 'border-b', title: '' },
	plain: { header: '', title: 'font-normal' },
}
const sizeStyles = { sm: 'text-sm', base: 'text-base' }

type FigureCardHeaderProps = {
	title: string
	variant?: keyof typeof variantStyles
	size?: keyof typeof sizeStyles
}

export function FigureCardHeader({
	title,
	variant = 'ruled',
	size = 'base',
}: FigureCardHeaderProps) {
	return (
		<CardHeader className={cn('py-4', variantStyles[variant].header)}>
			<CardTitle className={cn(sizeStyles[size], variantStyles[variant].title)}>
				{title}
			</CardTitle>
		</CardHeader>
	)
}
