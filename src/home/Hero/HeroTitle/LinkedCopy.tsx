import type { ReactNode } from 'react'
import { DashedLink } from '@/ui/primitives/DashedLink'
import type { HeroCopy } from '@/home/Hero/heroCopy'

/** The hero's body, with each `bodyLinks` label turned into its link. */
export function LinkedCopy({ copy }: { copy: HeroCopy }) {
	const hits = findLinks(copy)
	if (!hits.length) return copy.body

	const nodes: ReactNode[] = []
	let cursor = 0
	for (const hit of hits) {
		if (hit.index > cursor) nodes.push(copy.body.slice(cursor, hit.index))
		nodes.push(
			<DashedLink key={hit.label} href={hit.href} target='_blank' rel='noreferrer'>
				{hit.label}
			</DashedLink>,
		)
		cursor = hit.index + hit.label.length
	}
	if (cursor < copy.body.length) nodes.push(copy.body.slice(cursor))

	return <>{nodes}</>
}

// Each link's first place in the body, in reading order.
function findLinks({ body, bodyLinks = [] }: HeroCopy) {
	return bodyLinks
		.map((link) => ({ ...link, index: body.indexOf(link.label) }))
		.filter((link) => link.index !== -1)
		.sort((a, b) => a.index - b.index)
}
