import Link from 'next/link'
import type { ReactNode } from 'react'

/** A card that is one link: a cover on top, text below, lit on hover. */
export function MediaCard({ href, children }: { href: string; children: ReactNode }) {
	return (
		<Link
			href={href}
			className='group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-colors duration-300 hover:border-border'
		>
			{children}
		</Link>
	)
}
