import { notFound } from 'next/navigation'
import { PosterCapture } from '@/app/dev/emblem-posters/PosterCapture'

// Development only: renders the frames `bun run posters` saves.
export default function EmblemPosters() {
	if (process.env.NODE_ENV !== 'development') notFound()
	return <PosterCapture />
}
