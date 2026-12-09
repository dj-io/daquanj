import { createElement } from 'react'
import { NextResponse } from 'next/server'
import type { ContactMessage } from '@/site/Header/ContactDialog/ContactMessage'
import { ContactEmail } from '@/app/api/contact/ContactEmail/ContactEmail'
import { Resend } from 'resend'

/** Sends the contact emails. */
const resendClient = new Resend(process.env.RESEND_API_KEY as string)

/** Emails a contact form submission to the site's owner. */
export async function POST(request: Request) {
	try {
		const { name, email, message }: ContactMessage = await request.json()
		if (!email || !message) {
			return reply({ error: 'Email and message are required' }, 400)
		}

		const target = process.env.CONTACT_TARGET_EMAIL
		if (!target) {
			console.error('Missing CONTACT_TARGET_EMAIL env var')
			return reply({ error: 'Contact email not configured' }, 500)
		}

		const { data, error } = await resendClient.emails.send({
			from: `Message from DaquanJ <${process.env.FROM_EMAIL!}>`,
			to: [target],
			replyTo: [email],
			subject: `New contact from ${name || email}`,
			react: createElement(ContactEmail, { name, email, message }),
		})
		if (error) {
			console.error('Resend error', error)
			return reply(
				{ error: 'Failed to send contact email', details: error.message },
				500,
			)
		}

		return reply({ message: 'Message sent', data }, 200)
	} catch (error) {
		console.error('Unexpected error in /api/contact', error)
		return reply({ error: 'Unexpected error' }, 500)
	}
}

function reply(body: Record<string, unknown>, status: number) {
	return NextResponse.json(body, { status })
}
