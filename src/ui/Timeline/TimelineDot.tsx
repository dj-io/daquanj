import { cn } from '@/ui/cn'
import { ON_TRACK } from '@/ui/Timeline/timelineStyles'

/** A moment on the track, too short to draw as a bar, at `at` percent. */
export function TimelineDot({ at }: { at: number }) {
	return (
		<div
			className={cn(ON_TRACK, 'size-1.5 -translate-x-1/2 rounded-full bg-foreground')}
			style={{ left: `${at}%` }}
		/>
	)
}
