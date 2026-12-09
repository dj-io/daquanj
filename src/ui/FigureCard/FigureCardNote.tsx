import type { ReactNode } from 'react'
import { CardFooter } from '@/ui/shadcn/card'

/** A muted note at the foot of a figure card, ruled off above. */
export function FigureCardNote({ children }: { children: ReactNode }) {
	return (
		<CardFooter className='border-t py-3 text-sm leading-6 text-muted-foreground'>
			{children}
		</CardFooter>
	)
}
