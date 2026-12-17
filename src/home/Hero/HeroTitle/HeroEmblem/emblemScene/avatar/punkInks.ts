import type { PixelInk } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/PixelArt'

/**
 * The punk's inks, each cast in what a real figure of it would be:
 * lacquered outline, enamel whites, gold, a felt cap, vinyl skin, a
 * fuzzy beard and brows, glass pupils.
 */
export const PUNK_INKS: Record<string, PixelInk> = {
	k: { color: '#000000', finish: 'lacquer' },
	w: { color: '#ffffff', finish: 'enamel' },
	g: { color: '#f0c96c', finish: 'gold' },
	b: { color: '#425381', finish: 'felt' },
	s: { color: '#7e5c50', finish: 'vinyl' },
	e: { color: '#1b1b1b', finish: 'fuzz' },
	d: { color: '#3b312f', finish: 'fuzz' },
	m: { color: '#523b33', finish: 'vinyl' },
	p: { color: '#000000', finish: 'glass', eye: 'pupil' },
	o: { color: '#ffffff', finish: 'enamel', eye: 'white' },
}
