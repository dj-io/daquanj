import type { ReactNode } from 'react'

export function SiteBody({ children }: { children: ReactNode }) {
	return (
		<body className='font-[family-name:var(--font-family-base)] antialiased bg-background'>
			{children}
		</body>
	)
}
