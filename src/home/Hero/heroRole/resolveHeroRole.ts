import type { HeroRole } from '@/home/Hero/heroRole/HeroRole'

const DEFAULT_HERO_ROLE: HeroRole = 'pe'
const ROLES: HeroRole[] = ['pe', 'swe', 'ai']

/**
 * The hero role a `?role=` query asks for, or the default. Unknown values,
 * including the retired `home`, get the default.
 */
export function resolveHeroRole(
	value: string | string[] | undefined,
): HeroRole {
	const role = Array.isArray(value) ? value[0] : value
	return ROLES.find((known) => known === role) ?? DEFAULT_HERO_ROLE
}
