'use client'

import { FloatingBar } from '@/ui/FloatingBar/FloatingBar'
import { FloatingBarAction } from '@/ui/FloatingBar/FloatingBarAction'
import { useState } from 'react'

type AdjacentPost = { slug: string }

type ArticlePagerProps = {
	older?: AdjacentPost
	newer?: AdjacentPost
}

const COPIED_MS = 1600

// Uses the system share sheet where there is one, otherwise copies the link.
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

export function ArticlePager({ older, newer }: ArticlePagerProps) {
	const { copied, share } = useShareLink()

	return (
		<FloatingBar label='Article'>
			<FloatingBarAction href={older && `/writing/${older.slug}`}>Prev</FloatingBarAction>
			<FloatingBarAction onClick={share}>{copied ? 'Copied' : 'Share'}</FloatingBarAction>
			<FloatingBarAction href={newer && `/writing/${newer.slug}`}>Next</FloatingBarAction>
		</FloatingBar>

	)
}
