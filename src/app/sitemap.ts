import type { MetadataRoute } from 'next'
import { siteSitemap } from '@/site/siteSitemap'

/** sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
	return siteSitemap()
}
