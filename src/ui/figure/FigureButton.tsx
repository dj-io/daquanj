import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

const VARIANTS = {
	outline: 'border border-foreground/20 text-foreground hover:bg-foreground/5',
	solid: 'bg-foreground text-background hover:bg-foreground/85',
}

type FigureButtonProps = {
	label: string
	onClick: () => void
	variant?: keyof typeof VARIANTS
	children: ReactNode
}

export function FigureButton({
	label,
	onClick,
	variant = 'outline',
	children,
}: FigureButtonProps) {
	return (
		<Box
			as='button'
			type='button'
			aria-label={label}
			title={label}
			onClick={onClick}
			className={cn(
				'grid size-7 place-items-center transition-colors',
				'focus-visible:outline-2 focus-visible:outline-offset-2',
				'focus-visible:outline-foreground',
				VARIANTS[variant],
			)}
		>
			{children}
		</Box>
	)
}
