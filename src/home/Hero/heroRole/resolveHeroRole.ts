import type { HeroRole } from '@/home/Hero/heroRole/HeroRole'

const DEFAULT_HERO_ROLE: HeroRole = 'home'

/** The hero role a `?role=` query asks for, or the default. */
export function resolveHeroRole(
	value: string | string[] | undefined,
): HeroRole {
	const role = Array.isArray(value) ? value[0] : value
	if (role === 'ai' || role === 'pe' || role === 'home') return role
	return DEFAULT_HERO_ROLE
}
