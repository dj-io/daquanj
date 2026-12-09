'use client'

import { Box } from '@/ui/primitives/Box'
import { FormMessage } from '@/ui/form/FormMessage'
import { TextAreaField } from '@/ui/form/TextAreaField'
import { TextField } from '@/ui/form/TextField'
import { ContactDialogActions } from '@/site/Header/ContactDialog/ContactDialogActions'
import { CONTACT_DIALOG_COPY } from '@/site/Header/ContactDialog/contactDialogCopy'
import type { useContactForm } from '@/site/Header/ContactDialog/useContactForm'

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
				label={CONTACT_DIALOG_COPY.name.label}
				placeholder={CONTACT_DIALOG_COPY.name.placeholder}
				value={form.name}
				onChange={change}
			/>
			<TextField
				name='email'
				type='email'
				required
				label={CONTACT_DIALOG_COPY.email.label}
				placeholder={CONTACT_DIALOG_COPY.email.placeholder}
				value={form.email}
				onChange={change}
			/>
			<TextAreaField
				name='message'
				required
				label={CONTACT_DIALOG_COPY.message.label}
				placeholder={CONTACT_DIALOG_COPY.message.placeholder}
				value={form.message}
				onChange={change}
			/>
			{status && <FormMessage tone={status.tone}>{status.text}</FormMessage>}
			<ContactDialogActions submitting={submitting} onCancel={onCancel} />
		</Box>
	)
}
