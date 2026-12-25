'use client'

import { useState } from 'react'
import { PostPager } from '@/ui/PostPager/PostPager'
import { PostPagerLink } from '@/ui/PostPager/PostPagerLink'
import { PostPagerLinks } from '@/ui/PostPager/PostPagerLinks'
import { PostPagerShare } from '@/ui/PostPager/PostPagerShare'
import { ARTICLE_COPY } from '@/writing/md/primitives/MarkdownPage/articleCopy'

type AdjacentEssay = { href: string; title: string }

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
		<PostPager label={PAGER.label}>
			<PostPagerShare onClick={share}>
				{copied ? PAGER.copied : PAGER.share}
			</PostPagerShare>
			{(older || newer) && (
				<PostPagerLinks>
					{older && (
						<PostPagerLink
							href={older.href}
							side='previous'
							kicker={PAGER.older}
							title={older.title}
						/>
					)}
					{newer && (
						<PostPagerLink
							href={newer.href}
							side='next'
							kicker={PAGER.newer}
							title={newer.title}
						/>
					)}
				</PostPagerLinks>
			)}
		</PostPager>
	)
}
