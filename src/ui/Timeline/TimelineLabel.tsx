import type { ReactNode } from 'react'

type TimelineLabelProps = {
	/** Pin the label's left edge here, in percent from the left... */
	left?: number
	/** ...or its right edge here, in percent from the right. */
	right?: number
	children: ReactNode
}

/** A line of small text under the track, pinned to a point on it. */
export function TimelineLabel({ left, right, children }: TimelineLabelProps) {
	const pin =
		left !== undefined ? { left: `${left}%` } : { right: `${right ?? 0}%` }

	return (
		<p className='relative h-4 text-[11px] text-muted-foreground'>
			<span className='absolute top-0 whitespace-nowrap' style={pin}>
				{children}
			</span>
		</p>
	)
}
