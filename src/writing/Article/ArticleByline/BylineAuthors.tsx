import { Fragment } from 'react'
import { QuietLink } from '@/ui/primitives/QuietLink'
import { Text } from '@/ui/primitives/Text'
import type { BlogAuthor } from '@/writing/authors/blogAuthors'

/** The authors' names, comma separated, each linked if it has a page. */
export function BylineAuthors({ authors }: { authors: BlogAuthor[] }) {
	return (
		<Text tone='default' weight='medium'>
			{authors.map((author, index) => (
				<Fragment key={author.id}>
					{index > 0 ? ', ' : null}
					{author.url ? (
						<QuietLink href={author.url} target='_blank' rel='noopener noreferrer'>
							{author.name}
						</QuietLink>
					) : (
						author.name
					)}
				</Fragment>
			))}
		</Text>
	)
}
