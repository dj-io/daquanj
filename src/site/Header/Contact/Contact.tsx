'use client'

import { useState } from 'react'
import { captureEvent } from '@/analytics/captureEvent'
import { Modal } from '@/ui/Modal/Modal'
import { SwatchButton } from '@/ui/SwatchButton/SwatchButton'
import { ContactDialogHeader } from '@/site/Header/Contact/ContactDialogHeader'
import { contactInterest } from '@/site/Header/Contact/contactInterest'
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
	const showInterest = () =>
		contactInterest.dispatchEvent(new Event('interest'))
	const close = () => {
		setOpen(false)
		contact.clearStatus()
	}

	return (
		<>
			<SwatchButton
				label={CONTACT_COPY.action}
				swatch='apollo'
				onClick={openDialog}
				onPointerEnter={showInterest}
				onFocus={showInterest}
			/>
			{open && (
				<Modal>
					<ContactDialogHeader onClose={close} />
					<ContactForm contact={contact} onCancel={close} />
				</Modal>
			)}
		</>
	)
}
