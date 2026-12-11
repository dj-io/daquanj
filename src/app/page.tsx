import { CenteredScreen } from '@/ui/layout/CenteredScreen'
import { Hero } from '@/home/Hero/Hero'
import { FixedSiteFooter } from '@/site/FixedSiteFooter'

/** The home page: the hero, over the pinned footer. */
export default function Home() {
	return (
		<CenteredScreen>
			<Hero />
			<FixedSiteFooter />
		</CenteredScreen>

	)
}
