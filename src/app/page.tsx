import { CenteredScreen } from '@/ui/layout/CenteredScreen'
import { Hero } from '@/home/Hero/Hero'
import { currentSeason } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'
import { FixedSiteFooter } from '@/site/FixedSiteFooter'

// Rebuilt daily, so the season the avatar dresses for starts and ends
// on its own.
export const revalidate = 86400

/**
 * The home page: the hero, over the pinned footer. The season is decided
 * here, on the server, so the page's first paint and the scene agree.
 */
export default function Home() {
	return (
		<CenteredScreen>
			<Hero season={currentSeason()} />
			<FixedSiteFooter />
		</CenteredScreen>
	)
}
