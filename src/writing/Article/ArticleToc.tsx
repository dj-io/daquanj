import { Box } from '@/ui/primitives/Box'
import { QuietLink } from '@/ui/primitives/QuietLink'
import { Text } from '@/ui/primitives/Text'
import type { BlogHeading } from '@/writing/headings/BlogHeading'

/** A collapsible list of the post's sections, linking to each. */
export function ArticleToc({ headings }: { headings: BlogHeading[] }) {
	const sections = headings.filter((heading) => heading.level === 2)
	if (sections.length === 0) return null

	return (
		<Box as='details' className='group rounded-lg bg-muted/80 open:bg-muted'>
			<Box
				as='summary'
				className='flex cursor-pointer list-none items-center gap-2.5 px-4 py-3 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden'
			>
				<Text
					aria-hidden
					className='inline-block text-[0.65rem] leading-none transition-transform duration-200 group-open:rotate-90'
				>
					▶
				</Text>
				What&apos;s on this page
			</Box>
			<Box as='ol' className='space-y-2.5 px-4 pb-4'>
				{sections.map((heading) => (
					<Box as='li' key={heading.id}>
						<QuietLink href={`#${heading.id}`} className='text-sm text-muted-foreground'>
							{heading.text}
						</QuietLink>
					</Box>
				))}
			</Box>
		</Box>
	)
}
