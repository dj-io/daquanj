import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Text } from '@/ui/primitives/Text'

/**
 * A large italic serif headline in the brand colour: a short statement,
 * kept to a narrow measure and balanced when it wraps. A `\n` in it breaks
 * the line.
 */
export function SerifDisplay({ children }: { children: ReactNode }) {
	return (
		<Text
			as='h1'
			serif
			italic
			tone='grit'
			leading='snug'
			className={cn(
				'mx-auto w-full max-w-[23em] text-3xl md:text-[2.5rem]',
				'text-balance whitespace-pre-line',
			)}
		>
			{children}
		</Text>
	)
}
