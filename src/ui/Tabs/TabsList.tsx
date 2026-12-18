import type { ReactNode } from 'react'

export function TabsList({ children }: { children: ReactNode }) {
	return (
		<div className='mb-4 flex gap-6 border-b border-border text-sm'>
			{children}
		</div>
	)
}
