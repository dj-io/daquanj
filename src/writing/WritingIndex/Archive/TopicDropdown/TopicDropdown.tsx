'use client'

import { PillMenuContent } from '@/ui/PillMenu/PillMenuContent'
import { PillMenuItem } from '@/ui/PillMenu/PillMenuItem'
import { PillMenuTrigger } from '@/ui/PillMenu/PillMenuTrigger'
import { DropdownMenu } from '@/ui/shadcn/dropdown-menu'
import {
	TOPIC_FILTERS,
	type TopicFilter,
} from '@/writing/WritingIndex/Archive/TopicDropdown/topicFilters'
import { WRITING_INDEX_COPY } from '@/writing/WritingIndex/writingIndexCopy'

type TopicDropdownProps = {
	active: TopicFilter
	onChange: (topic: TopicFilter) => void
}

/** A pill that opens the topic filters; the active one is ticked. */
export function TopicDropdown({ active, onChange }: TopicDropdownProps) {
	const current =
		TOPIC_FILTERS.find((topic) => topic.slug === active) ?? TOPIC_FILTERS[0]

	return (
		<DropdownMenu>
			<PillMenuTrigger aria-label={WRITING_INDEX_COPY.topicFilter}>
				{current.label}
			</PillMenuTrigger>
			<PillMenuContent align='start' sideOffset={8}>
				{TOPIC_FILTERS.map((topic) => (
					<PillMenuItem
						key={topic.slug}
						checked={topic.slug === active}
						onSelect={() => onChange(topic.slug)}
					>
						{topic.label}
					</PillMenuItem>
				))}
			</PillMenuContent>
		</DropdownMenu>
	)
}
