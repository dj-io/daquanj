import { HomePage } from '@/home/HomePage'
import { FixedSiteFooter } from '@/site/SiteFooter/FixedSiteFooter'

type HomeProps = {
	searchParams: Promise<{ role?: string | string[] }>
}

/** The home page, with the site's footer pinned below it. */
export default function Home({ searchParams }: HomeProps) {
	return <HomePage searchParams={searchParams} footer={<FixedSiteFooter />} />
}
