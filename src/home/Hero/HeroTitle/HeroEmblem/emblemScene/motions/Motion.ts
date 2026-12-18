// Poses the scene for the seconds since the motion started, and returns whether
// it's still running.
export type Motion = (seconds: number) => boolean
