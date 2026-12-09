'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { SURFACE_STYLES } from '@/ui/primitives/surfaceStyles'

type ModalProps = {
	/** What a screen reader announces the dialog as. */
	label: string
	/** Called when the reader dismisses it: Escape, or the browser's back. */
	onClose: () => void
	children: ReactNode
}

/**
 * A centered panel over a dimmed, blurred page. It's the browser's own modal
 * dialog, so focus moves into it and back out, Tab stays inside, Escape
 * closes it, and the page behind is inert.
 */
export function Modal({ label, onClose, children }: ModalProps) {
	const dialog = useRef<HTMLDialogElement>(null)

	// Removing the element ends the modal, so there's nothing to clean up.
	useEffect(() => {
		if (!dialog.current?.open) dialog.current?.showModal()
	}, [])

	return (
		<Box
			as='dialog'
			ref={dialog}
			aria-label={label}
			onClose={onClose}
			className={cn(
				SURFACE_STYLES,
				'm-auto w-full max-w-md text-foreground shadow-xl backdrop:bg-black/40 backdrop:backdrop-blur-sm',
			)}
		>
			{children}
		</Box>
	)
}
