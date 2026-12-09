'use client'

import { CheckIcon, ChevronDownIcon } from 'lucide-react'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/ui/shadcn/dropdown-menu'
import { cn } from '@/ui/cn'
import { PILL_STYLES } from '@/ui/form/pillStyles'
import { Text } from '@/ui/primitives/Text'
import {
	TOPIC_FILTERS,
	type TopicFilter,
} from '@/writing/WritingIndex/Archive/TopicDropdown/topicFilters'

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
			<DropdownMenuTrigger
				aria-label='Filter writing by topic'
				className={cn(PILL_STYLES, 'inline-flex items-center gap-1.5 border-border/80 px-3.5 hover:bg-accent/60 focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:bg-accent/60 [&[data-state=open]_svg]:rotate-180')}
			>
				{current.label}
				<ChevronDownIcon className='size-3.5 text-muted-foreground transition-transform duration-200' />
			</DropdownMenuTrigger>
			<DropdownMenuContent
				align='start'
				sideOffset={8}
				className='min-w-40 rounded-xl border-border/80 bg-popover p-1.5 shadow-lg'
			>
				{TOPIC_FILTERS.map((topic) => (
					<DropdownMenuItem
						key={topic.slug}
						onSelect={() => onChange(topic.slug)}
						className='cursor-pointer justify-between rounded-lg px-3 py-2.5 text-sm'
					>
						<Text>{topic.label}</Text>
						{topic.slug === active && <CheckIcon className='size-3.5 text-foreground' />}
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
