import { handleContactRequest } from '@/contact/handleContactRequest'

/** Sends a contact form submission by email. */
export async function POST(request: Request) {
	return handleContactRequest(request)
}
