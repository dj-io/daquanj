'use client'

import { Box } from '@/ui/primitives/Box'
import { FormMessage } from '@/ui/form/FormMessage'
import { TextAreaField } from '@/ui/form/TextAreaField'
import { TextField } from '@/ui/form/TextField'
import { ContactFormActions } from '@/site/Header/Contact/ContactForm/ContactFormActions'
import { CONTACT_COPY } from '@/site/Header/Contact/contactCopy'
import type { useContactForm } from '@/site/Header/Contact/useContactForm'

type ContactFormProps = {
	contact: ReturnType<typeof useContactForm>
	onCancel: () => void
}

/** Name, email and message, then how sending went, then the actions. */
export function ContactForm({ contact, onCancel }: ContactFormProps) {
	const { form, submitting, status, change, submit } = contact

	return (
		<Box as='form' className='space-y-3' onSubmit={submit}>
			<TextField
				name='name'
				type='text'
				label={CONTACT_COPY.name.label}
				placeholder={CONTACT_COPY.name.placeholder}
				value={form.name}
				onChange={change}
			/>
			<TextField
				name='email'
				type='email'
				required
				label={CONTACT_COPY.email.label}
				placeholder={CONTACT_COPY.email.placeholder}
				value={form.email}
				onChange={change}
			/>
			<TextAreaField
				name='message'
				required
				label={CONTACT_COPY.message.label}
				placeholder={CONTACT_COPY.message.placeholder}
				value={form.message}
				onChange={change}
			/>
			{status && <FormMessage tone={status.tone}>{status.text}</FormMessage>}
			<ContactFormActions submitting={submitting} onCancel={onCancel} />
		</Box>
	)
}
