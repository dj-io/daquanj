import { Stack } from '@/ui/primitives/Stack'
import { Hero } from '@/home/Hero/Hero'
import { resolveHeroRole } from '@/home/Hero/heroRole/resolveHeroRole'
import { FixedSiteFooter } from '@/site/FixedSiteFooter/FixedSiteFooter'

type HomeProps = {
	searchParams: Promise<{ role?: string | string[] }>
}

/** The home page: the hero for the `?role=` asked for, over the pinned footer. */
export default async function Home({ searchParams }: HomeProps) {
	const { role } = await searchParams

	return (
		<Stack
			as='main'
			direction='row'
			align='center'
			justify='center'
			className='min-h-svh overflow-x-clip bg-background'
		>
			<Hero role={resolveHeroRole(role)} />
			<FixedSiteFooter />
		</Stack>
	)
}
