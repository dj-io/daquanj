/**
 * One animation: poses the scene for the given seconds since it started,
 * and returns whether it's still running.
 */
export type Motion = (seconds: number) => boolean
