import type { ReactNode } from 'react'
import { DashedLink } from '@/ui/primitives/DashedLink'
import type { HeroCopy } from '@/home/Hero/HeroTitle/HeroHeading/heroCopy'

type Links = HeroCopy['links']

type LinkedCopyProps = {
	text: string
	links: Links
}

// Each link's first place in the text, in reading order.
function findLinks(text: string, links: Links) {
	return links
		.map((link) => ({ ...link, index: text.indexOf(link.label) }))
		.filter((link) => link.index !== -1)
		.sort((a, b) => a.index - b.index)
}

/** A line of hero copy, with each of `links`' labels turned into its link. */
export function LinkedCopy({ text, links }: LinkedCopyProps) {
	const hits = findLinks(text, links)
	if (!hits.length) return text

	const nodes: ReactNode[] = []
	let cursor = 0
	for (const hit of hits) {
		if (hit.index > cursor) nodes.push(text.slice(cursor, hit.index))
		nodes.push(
			<DashedLink
				key={hit.label}
				href={hit.href}
				target='_blank'
				rel='noreferrer'
			>
				{hit.label}
			</DashedLink>,
		)
		cursor = hit.index + hit.label.length
	}
	if (cursor < text.length) nodes.push(text.slice(cursor))

	return <>{nodes}</>
}
