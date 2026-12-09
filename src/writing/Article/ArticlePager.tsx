'use client'

import { FloatingBar } from '@/ui/FloatingBar/FloatingBar'
import { FloatingBarAction } from '@/ui/FloatingBar/FloatingBarAction'
import { useState } from 'react'
import { ARTICLE_COPY } from '@/writing/Article/articleCopy'

type AdjacentPost = { slug: string }

type ArticlePagerProps = {
	older?: AdjacentPost
	newer?: AdjacentPost
}

// How long 'Copied' shows after copying the link, in ms.
const COPIED_MS = 1600

/**
 * Shares the page through the system share sheet, or copies its link where
 * there's none. `copied` is true briefly after a copy.
 */
function useShareLink() {
	const [copied, setCopied] = useState(false)

	const share = async () => {
		const url = window.location.href
		try {
			if (navigator.share) {
				await navigator.share({ title: document.title, url })
				return
			}
			await navigator.clipboard.writeText(url)
			setCopied(true)
			window.setTimeout(() => setCopied(false), COPIED_MS)
		} catch {
			// The visitor closed the share sheet.
		}
	}

	return { copied, share }
}

/** A floating pill at the bottom: previous post, share, next post. */
export function ArticlePager({ older, newer }: ArticlePagerProps) {
	const { copied, share } = useShareLink()

	return (
		<FloatingBar label={ARTICLE_COPY.pager}>
			<FloatingBarAction href={older && `/writing/${older.slug}`}>{ARTICLE_COPY.older}</FloatingBarAction>
			<FloatingBarAction onClick={share}>{copied ? ARTICLE_COPY.copied : ARTICLE_COPY.share}</FloatingBarAction>
			<FloatingBarAction href={newer && `/writing/${newer.slug}`}>{ARTICLE_COPY.newer}</FloatingBarAction>
		</FloatingBar>

	)
}
