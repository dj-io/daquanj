'use client'

import { Stack } from '@/ui/primitives/Stack'
import { PagerAction } from '@/writing/Article/ArticlePager/PagerAction'
import { useState } from 'react'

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
		<Stack
			as='nav'
			aria-label='Article'
			direction='row'
			align='center'
			className='fixed bottom-5 left-1/2 z-40 -translate-x-1/2 gap-8 rounded-full bg-zinc-900/90 px-7 py-2.5 text-sm text-white shadow-lg backdrop-blur-md'
		>
			<PagerAction href={older && `/writing/${older.slug}`}>Prev</PagerAction>
			<PagerAction onClick={share}>{copied ? 'Copied' : 'Share'}</PagerAction>
			<PagerAction href={newer && `/writing/${newer.slug}`}>Next</PagerAction>
		</Stack>
	)
}
