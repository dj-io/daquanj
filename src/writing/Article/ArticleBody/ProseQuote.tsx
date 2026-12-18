import type { ComponentProps, ReactNode } from 'react'
import { slug } from 'github-slugger'
import { PullQuote } from '@/ui/prose/blocks/PullQuote'

function textOf(node: ReactNode): string {
	if (node == null || typeof node === 'boolean') return ''
	if (typeof node === 'string' || typeof node === 'number') return String(node)
	if (Array.isArray(node)) return node.map(textOf).join('')
	if (typeof node === 'object' && 'props' in node) {
		return textOf((node as { props?: { children?: ReactNode } }).props?.children)
	}
	return ''
}

export function ProseQuote({ children, ...props }: ComponentProps<'blockquote'>) {
	const text = textOf(children).replace(/\s+/g, ' ').trim()

	return (
		<PullQuote id={text ? slug(text) : undefined} {...props}>
			{children}
		</PullQuote>
	)
}

