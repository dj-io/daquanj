import type { ReactNode } from 'react'

/** A padded block of an email's content. */
export function EmailSection({ children }: { children: ReactNode }) {
	return <div style={{ padding: '24px' }}>{children}</div>
}
