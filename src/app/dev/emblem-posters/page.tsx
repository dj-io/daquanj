import { notFound } from 'next/navigation'
import { PosterCapture } from '@/app/dev/emblem-posters/PosterCapture'

export default function EmblemPosters() {
	if (process.env.NODE_ENV !== 'development') notFound()
	return <PosterCapture />
}
