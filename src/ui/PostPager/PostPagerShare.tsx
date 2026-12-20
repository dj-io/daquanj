import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

type PostPagerShareProps = { onClick: () => void; children: string }

export function PostPagerShare({ onClick, children }: PostPagerShareProps) {
	return (
		<Box
			as='button'
			type='button'
			onClick={onClick}
			aria-live='polite'
			className={cn(
				'self-start font-mono text-sm uppercase tracking-[0.08em]',
				'text-muted-foreground transition-colors hover:text-foreground',
			)}
		>
			{children}
		</Box>
	)
}
