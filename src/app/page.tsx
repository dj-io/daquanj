import { CenteredScreen } from '@/ui/layout/CenteredScreen'
import { Hero } from '@/home/Hero/Hero'
import { resolveHeroRole } from '@/home/Hero/heroRole/resolveHeroRole'
import { FixedSiteFooter } from '@/site/FixedSiteFooter'

type HomeProps = {
	searchParams: Promise<{ role?: string | string[] }>
}

/** The home page: the hero for the `?role=` asked for, over the pinned footer. */
export default async function Home({ searchParams }: HomeProps) {
	const { role } = await searchParams

	return (
		<CenteredScreen>
			<Hero role={resolveHeroRole(role)} />
			<FixedSiteFooter />
		</CenteredScreen>

	)
}
