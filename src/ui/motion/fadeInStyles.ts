/**
 * Fades an element in from the first paint, after its `animationDelay`;
 * reduced motion shows it at once. CSS plays it, so it never waits on the
 * page's scripts, and the element holds clear until its delay is up.
 */
export const FADE_IN_STYLES =
	'animate-[fade-in_0.45s_ease-out_backwards] motion-reduce:animate-none'
