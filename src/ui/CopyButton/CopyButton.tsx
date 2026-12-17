'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/ui/cn'
import { DASHED_LINK_STYLES } from '@/ui/primitives/dashedLinkStyles'

// How long it says it's copied before saying what it does again.
const COPIED_MS = 1800

type CopyButtonProps = {
	text: string
	label: string
	/** Said for a moment once it's copied. */
	copiedLabel: string
}

/**
 * Copies `text` to the clipboard, and says so: drawn as a dashed link in
 * a sentence.
 */
export function CopyButton({ text, label, copiedLabel }: CopyButtonProps) {
	const [copied, setCopied] = useState(false)

	useEffect(() => {
		if (!copied) return
		const timer = window.setTimeout(() => setCopied(false), COPIED_MS)
		return () => window.clearTimeout(timer)
	}, [copied])

	const copy = async () => {
		await navigator.clipboard.writeText(text)
		setCopied(true)
	}

	return (
		<button
			type='button'
			onClick={copy}
			aria-live='polite'
			className={cn('cursor-pointer italic', DASHED_LINK_STYLES)}
		>
			{copied ? copiedLabel : label}
		</button>
	)
}
