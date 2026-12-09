import type { ReactNode } from 'react'
import { Stack } from '@/ui/primitives/Stack'
import { resolveHeroRole } from '@/home/heroRole/resolveHeroRole'
import { Hero } from '@/home/Hero/Hero'

type HomePageProps = {
	searchParams: Promise<{ role?: string | string[] }>
	/** Rendered after the hero; the route passes the site's fixed footer. */
	footer: ReactNode
}

/** The home page: the hero for the `?role=` asked for. */
export async function HomePage({ searchParams, footer }: HomePageProps) {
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
			{footer}
		</Stack>
	)
}
