'use client'

import { useState } from 'react'
import { captureEvent } from '@/analytics/captureEvent'
import { Modal } from '@/ui/Modal/Modal'
import { HeaderAction } from '@/site/Header/HeaderAction'
import { ContactDialogHeader } from '@/site/Header/Contact/ContactDialogHeader'
import { CONTACT_COPY } from '@/site/Header/Contact/contactCopy'
import { ContactForm } from '@/site/Header/Contact/ContactForm/ContactForm'
import { useContactForm } from '@/site/Header/Contact/useContactForm'

/** The header's contact action, and the form it opens in a modal. */
export function Contact() {
	const [open, setOpen] = useState(false)
	// Lives here, not in the form, so typed text survives closing.
	const contact = useContactForm()
	const openDialog = () => {
		setOpen(true)
		captureEvent('contact_dialog_opened')
	}
	const close = () => {
		setOpen(false)
		contact.clearStatus()
	}

	return (
		<>
			<HeaderAction label={CONTACT_COPY.action} swatch='bg-apollo' onClick={openDialog} />
			{open && (
				<Modal>
					<ContactDialogHeader onClose={close} />
					<ContactForm contact={contact} onCancel={close} />
				</Modal>
			)}
		</>
	)
}
