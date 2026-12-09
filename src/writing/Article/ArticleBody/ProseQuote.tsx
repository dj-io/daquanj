import type { ComponentProps, ReactNode } from 'react'
import { PullQuote } from '@/ui/prose/blocks/PullQuote'
import { slugifyHeading } from '@/writing/headings/slugifyHeading'

function textOf(node: ReactNode): string {
	if (node == null || typeof node === 'boolean') return ''
	if (typeof node === 'string' || typeof node === 'number') return String(node)
	if (Array.isArray(node)) return node.map(textOf).join('')
	if (typeof node === 'object' && 'props' in node) {
		return textOf((node as { props?: { children?: ReactNode } }).props?.children)
	}
	return ''
}

/**
 * A pull quote. It carries an anchor id, since posts without `##` headings
 * list their quotes in the table of contents.
 */
export function ProseQuote({ children, ...props }: ComponentProps<'blockquote'>) {
	const text = textOf(children).replace(/\s+/g, ' ').trim()

	return (
		<PullQuote id={text ? slugifyHeading(text) : undefined} {...props}>
			{children}
		</PullQuote>
	)
}

