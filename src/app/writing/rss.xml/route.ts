import { rssFeedResponse } from '@/writing/feeds/rssFeedResponse'

/** The writing section's RSS feed. */
export function GET() {
	return rssFeedResponse()
}
