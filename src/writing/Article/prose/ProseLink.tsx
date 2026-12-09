import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

const LINK_STYLES =
	'underline decoration-blog-accent/45 underline-offset-3 transition-colors ' +
	'hover:text-blog-accent hover:decoration-blog-accent'

/** A link in a post: in place for this site's pages, a new tab otherwise. */
export function ProseLink({ href, className, ...props }: ComponentProps<'a'>) {
	const styles = cn(LINK_STYLES, className)
	if (href?.startsWith('/')) {
		return <Link href={href} className={styles} {...props} />
	}
	return (
		<Box
			as='a'
			href={href}
			className={styles}
			target='_blank'
			rel='noopener noreferrer'
			{...props}
		/>
	)
}
