import { cn } from '@/ui/cn'
import { ON_TRACK } from '@/ui/Timeline/timelineStyles'

/** A stretch of the track, from `from` to `to` percent. */
export function TimelineBar({ from, to }: { from: number; to: number }) {
	return (
		<div
			className={cn(ON_TRACK, 'h-1 rounded-full bg-foreground')}
			style={{ left: `${from}%`, right: `${100 - to}%` }}
		/>
	)
}
