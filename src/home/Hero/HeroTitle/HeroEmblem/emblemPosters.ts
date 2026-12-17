// Written by scripts/renderEmblemPosters.mjs: to render them
// again, run `bun run posters` with the dev server up, rather than
// editing this.
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

/**
 * The intro's opening frame, prerendered for every season the avatar
 * dresses for, and for every day between. Content-hashed: a new render
 * gets a new name, so no cache serves the old.
 */
export const EMBLEM_POSTERS: Record<Season | 'everyday', string> = {
	everyday: '/images/emblem/medallion-poster-everyday.8be5cba2.webp',
	christmas: '/images/emblem/medallion-poster-christmas.2aac02e0.webp',
}
