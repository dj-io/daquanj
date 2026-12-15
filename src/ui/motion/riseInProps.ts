/**
 * Motion props that lift an element 12px into place as it fades in, or show
 * it at once when the visitor prefers reduced motion.
 * @param timing seconds: how long the rise takes and how long it waits.
 */
export function riseInProps(
	visible: boolean,
	reduceMotion: boolean,
	timing: { duration: number; delay: number },
) {
	return {
		initial: false,
		animate: visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
		transition: {
			duration: timing.duration,
			delay: reduceMotion ? 0 : timing.delay,
			ease: 'easeOut',
		},
	} as const
}
