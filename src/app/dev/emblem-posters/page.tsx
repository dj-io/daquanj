import { notFound } from 'next/navigation'
import { PosterCapture } from '@/app/dev/emblem-posters/PosterCapture'

/**
 * The intro's first frame for every season, rendered for `bun run
 * posters` to save as the home page's posters. In development only.
 */
export default function EmblemPosters() {
	if (process.env.NODE_ENV !== 'development') notFound()
	return <PosterCapture />
}
