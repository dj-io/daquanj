import { cn } from '@/ui/cn'
import { ON_TRACK } from '@/ui/Timeline/timelineStyles'

/** A pulsing dot at the track's right edge: this is still going. */
export function TimelineLiveEdge() {
	return (
		<span className={cn(ON_TRACK, 'right-0 flex size-1.5 translate-x-1/2')}>
			<span className='absolute inline-flex size-full animate-ping rounded-full bg-foreground opacity-60' />
			<span className='relative inline-flex size-1.5 rounded-full bg-foreground' />
		</span>
	)
}
