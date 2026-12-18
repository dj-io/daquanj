'use client'

import { FloatingBar } from '@/ui/FloatingBar/FloatingBar'
import { FloatingBarAction } from '@/ui/FloatingBar/FloatingBarAction'
import { useState } from 'react'
import { ARTICLE_COPY } from '@/writing/md/primitives/MarkdownPage/articleCopy'

type AdjacentEssay = { href: string }

type ArticlePagerProps = {
	older?: AdjacentEssay
	newer?: AdjacentEssay
}

const COPIED_MS = 1600
const PAGER = ARTICLE_COPY.pager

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
		<FloatingBar label={PAGER.label}>
			<FloatingBarAction href={older?.href}>{PAGER.older}</FloatingBarAction>
			<FloatingBarAction onClick={share}>
				{copied ? PAGER.copied : PAGER.share}
			</FloatingBarAction>
			<FloatingBarAction href={newer?.href}>{PAGER.newer}</FloatingBarAction>
		</FloatingBar>
	)
}
