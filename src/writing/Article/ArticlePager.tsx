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

function wasDismissed(error: unknown) {
	return error instanceof DOMException && error.name === 'AbortError'
}

async function handledByShareSheet(url: string) {
	if (!navigator.share) return false
	try {
		await navigator.share({ title: document.title, url })
		return true
	} catch (error) {
		return wasDismissed(error)
	}
}

function useShareLink() {
	const [copied, setCopied] = useState(false)

	const share = async () => {
		const url = window.location.href
		if (await handledByShareSheet(url)) return
		await navigator.clipboard.writeText(url)
		setCopied(true)
		window.setTimeout(() => setCopied(false), COPIED_MS)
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
