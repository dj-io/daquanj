import { CenteredScreen } from '@/ui/layout/CenteredScreen'
import { Hero } from '@/home/Hero/Hero'
import { currentSeason } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'
import { FixedSiteFooter } from '@/site/FixedSiteFooter'

export const revalidate = 86400

export default function Home() {
	return (
		<CenteredScreen>
			<Hero season={currentSeason()} />
			<FixedSiteFooter />
		</CenteredScreen>
	)
}
