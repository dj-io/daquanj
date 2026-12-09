'use client'

import {
	cloneElement,
	useState,
	type MouseEvent,
	type MouseEventHandler,
	type ReactElement,
} from 'react'
import { captureEvent } from '@/analytics/captureEvent'
import { Modal } from '@/ui/Modal/Modal'
import { ContactDialogHeader } from '@/site/Header/ContactDialog/ContactDialogHeader'
import { ContactForm } from '@/site/Header/ContactDialog/ContactForm'
import { useContactForm } from '@/site/Header/ContactDialog/useContactForm'

type ContactDialogProps = {
	/** The element that opens the dialog; its own onClick still runs. */
	children: ReactElement<{ onClick?: MouseEventHandler }>
}

/** Opens the contact form in a modal from whatever it wraps. */
export function ContactDialog({ children }: ContactDialogProps) {
	const [open, setOpen] = useState(false)
	// Lives here, not in the form, so typed text survives closing.
	const contact = useContactForm()
	const close = () => {
		setOpen(false)
		contact.clearStatus()
	}

	const trigger = cloneElement(children, {
		onClick: (event: MouseEvent) => {
			children.props.onClick?.(event)
			if (event.defaultPrevented) return
			setOpen(true)
			captureEvent('contact_dialog_opened')
		},
	})

	return (
		<>
			{trigger}
			{open && (
				<Modal>
					<ContactDialogHeader onClose={close} />
					<ContactForm contact={contact} onCancel={close} />
				</Modal>
			)}
		</>
	)
}
