// Written by scripts/renderEmblemPosters.mjs: run `bun run posters`
// with the dev server up instead of editing this.
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

// Content-hashed: a new render gets a new name, so no cache serves the
// old one.
export const EMBLEM_POSTERS: Record<Season | 'everyday', string> = {
	everyday: '/images/emblem/medallion-poster-everyday.8be5cba2.webp',
	christmas: '/images/emblem/medallion-poster-christmas.6e3bc7f0.webp',
}
