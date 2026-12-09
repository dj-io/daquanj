'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import { captureEvent } from '@/analytics/captureEvent'
import type { ContactMessage } from '@/site/Header/ContactDialog/ContactMessage'
import { CONTACT_DIALOG_COPY } from '@/site/Header/ContactDialog/contactDialogCopy'

const EMPTY_FORM: ContactMessage = { name: '', email: '', message: '' }

type Status = { tone: 'error' | 'success'; text: string }

function postContact(form: ContactMessage) {
	return fetch('/api/contact', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(form),
	})
}

/** The contact form's fields and submission, posted to /api/contact. */
export function useContactForm() {
	const [form, setForm] = useState(EMPTY_FORM)
	const [submitting, setSubmitting] = useState(false)
	const [status, setStatus] = useState<Status>()

	const change = (
		event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const { name, value } = event.target
		setForm((previous) => ({ ...previous, [name]: value }))
	}

	const submit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		captureEvent('contact_form_submitted', { form })
		setSubmitting(true)
		setStatus(undefined)

		try {
			const response = await postContact(form)
			if (!response.ok) {
				const data = await response.json().catch(() => ({}))
				setStatus({ tone: 'error', text: data?.error || CONTACT_DIALOG_COPY.failed })
				captureEvent('contact_form_error', { status: response.status })
				return
			}
			setStatus({ tone: 'success', text: CONTACT_DIALOG_COPY.sent })
			captureEvent('contact_form_success', { form })
			setForm(EMPTY_FORM)
		} catch (error) {
			console.error(error)
			setStatus({ tone: 'error', text: CONTACT_DIALOG_COPY.offline })
		} finally {
			setSubmitting(false)
		}
	}

	return {
		form,
		submitting,
		status,
		change,
		submit,
		clearStatus: () => setStatus(undefined),
	}
}
