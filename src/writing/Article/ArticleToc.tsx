import { Disclosure } from '@/ui/Disclosure/Disclosure'
import { Box } from '@/ui/primitives/Box'
import { QuietLink } from '@/ui/primitives/QuietLink'
import { Text } from '@/ui/primitives/Text'
import type { BlogHeading } from '@/writing/headings/BlogHeading'

/** A collapsible list of the post's sections, linking to each. */
export function ArticleToc({ headings }: { headings: BlogHeading[] }) {
	const sections = headings.filter((heading) => heading.level === 2)
	if (sections.length === 0) return null

	return (
		<Disclosure summary={"What's on this page"}>
			<Box as='ol' className='space-y-2.5'>
				{sections.map((heading) => (
					<Text as='li' key={heading.id} size='sm' tone='muted'>
						<QuietLink href={`#${heading.id}`}>{heading.text}</QuietLink>
					</Text>
				))}
			</Box>
		</Disclosure>
	)
}
