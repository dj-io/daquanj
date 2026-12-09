import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { slugifyHeading } from '@/writing/headings/slugifyHeading'

/**
 * A pull quote. It carries an anchor id, since posts without `##` headings
 * list their quotes in the table of contents.
 */
export function ProseQuote({
	className,
	children,
	...props
}: ComponentProps<'blockquote'>) {
	const text = textOf(children).replace(/\s+/g, ' ').trim()

	return (
		<Box
			as='blockquote'
			id={text ? slugifyHeading(text) : undefined}
			className={cn(
				'my-8 scroll-mt-28 border-l-[3px] border-blog-accent pl-5',
				'font-crimson text-xl italic leading-relaxed text-grit',
				className,
			)}
			{...props}
		>
			{children}
		</Box>
	)
}

function textOf(node: ReactNode): string {
	if (node == null || typeof node === 'boolean') return ''
	if (typeof node === 'string' || typeof node === 'number') return String(node)
	if (Array.isArray(node)) return node.map(textOf).join('')
	if (typeof node === 'object' && 'props' in node) {
		return textOf((node as { props?: { children?: ReactNode } }).props?.children)
	}
	return ''
}
