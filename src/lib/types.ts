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

// 'YYYY-MM' or 'YYYY-MM-DD'. Omit `end` for ongoing work.
export type ProjectDates = {
	start: string
	end?: string
}

export type ProjectLink = SocialLink & {
	info: {
		about: string
		timeline: ProjectTimeline
		dates?: ProjectDates
		role: string
		contributions: string
	}
}
