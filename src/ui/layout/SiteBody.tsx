import type { ReactNode } from 'react'

/** The document's `<body>`: the base font, smoothing and background. */
export function SiteBody({ children }: { children: ReactNode }) {
	return (
		<body className='font-[family-name:var(--font-family-base)] antialiased bg-background'>
			{children}
		</body>
	)
}
