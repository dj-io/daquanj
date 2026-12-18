import { CenteredScreen } from '@/ui/layout/CenteredScreen'
import { Hero } from '@/home/Hero/Hero'
import { currentSeason } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'
import { FixedSiteFooter } from '@/site/FixedSiteFooter'

// Rebuilt daily, so the season starts and ends on its own.
export const revalidate = 86400

// The season is decided on the server so the first paint and the scene agree.
export default function Home() {
	return (
		<CenteredScreen>
			<Hero season={currentSeason()} />
			<FixedSiteFooter />
		</CenteredScreen>
	)
}
