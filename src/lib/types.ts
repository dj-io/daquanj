import type { ComponentType } from 'react'

export type HeroRole = 'ai' | 'pe' | 'home'

export type CopyLink = {
	label: string
	href: string
}

export interface Copy {
	heading: string
	body: string
	bodyLinks?: CopyLink[]
	subline?: string
}

export type ProjectTimeline = 'Active' | 'Completed' | 'Sidelined'

export type SocialLink = {
	name: string
	url: string
	handle: string
	internal?: boolean
}

export type ProjectLink = SocialLink & {
	info: {
		about: string
		timelineIcon: ComponentType<{ className?: string }>
		timeline: ProjectTimeline
		role: string
		contributions: string
	}
}
