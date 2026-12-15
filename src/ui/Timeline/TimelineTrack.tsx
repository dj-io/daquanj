import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { ON_TRACK } from '@/ui/Timeline/timelineStyles'

type TimelineTrackProps = {
	/** Tick positions along the track, in percent. */
	ticks: number[]
	children: ReactNode
}

/** A thin line with tick marks; spans and edges are drawn on top of it. */
export function TimelineTrack({ ticks, children }: TimelineTrackProps) {
	return (
		<div className='relative h-1.5'>
			<div className={cn(ON_TRACK, 'inset-x-0 h-px bg-border')} />
			{ticks.map((at) => (
				<div
					key={at}
					className={cn(ON_TRACK, 'h-1.5 w-px bg-border')}
					style={{ left: `${at}%` }}
				/>
			))}
			{children}
		</div>
	)
}
