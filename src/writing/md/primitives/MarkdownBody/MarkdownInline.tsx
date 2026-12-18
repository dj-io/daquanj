import type { ReactNode } from 'react'
import type { Token, Tokens } from 'marked'
import { ProseCode } from '@/ui/prose/text/ProseCode'
import { ProseEmphasis } from '@/ui/prose/text/ProseEmphasis'
import { ProseLink } from '@/ui/prose/text/ProseLink'
import { ProseStrong } from '@/ui/prose/text/ProseStrong'

function inline(token: Token, key: number): ReactNode {
	switch (token.type) {
		case 'text':
		case 'escape':
			return 'tokens' in token && token.tokens ? (
				<MarkdownInline key={key} tokens={token.tokens} />
			) : (
				token.text
			)
		case 'strong':
			return (
				<ProseStrong key={key}>
					<MarkdownInline tokens={(token as Tokens.Strong).tokens} />
				</ProseStrong>
			)
		case 'em':
			return (
				<ProseEmphasis key={key}>
					<MarkdownInline tokens={(token as Tokens.Em).tokens} />
				</ProseEmphasis>
			)
		case 'codespan':
			return <ProseCode key={key}>{token.text}</ProseCode>
		case 'link':
			return (
				<ProseLink key={key} href={(token as Tokens.Link).href}>
					<MarkdownInline tokens={(token as Tokens.Link).tokens} />
				</ProseLink>
			)
		case 'br':
			return <br key={key} />
		default:
			throw new Error(`Essays don't draw inline "${token.type}": ${token.raw}`)
	}
}

export function MarkdownInline({ tokens }: { tokens: ReadonlyArray<Token> }) {
	return tokens.map(inline)
}
