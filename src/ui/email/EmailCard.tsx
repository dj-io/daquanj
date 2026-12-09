import type { ReactNode } from 'react'
import { EMAIL_THEME } from '@/ui/email/emailTheme'

type EmailCardProps = {
	label: string
	children: ReactNode
	/** Leave room for another card below. */
	spaced?: boolean
}

/** A labelled box in an email. */
export function EmailCard({ label, children, spaced = false }: EmailCardProps) {
	return (
		<div
			style={{
				backgroundColor: EMAIL_THEME.card,
				border: `1px solid ${EMAIL_THEME.rule}`,
				borderRadius: '10px',
				padding: '14px',
				marginBottom: spaced ? '14px' : undefined,
			}}
		>
			<div
				style={{
					fontSize: '12px',
					color: EMAIL_THEME.inkMuted,
					marginBottom: '6px',
				}}
			>
				{label}
			</div>
			{children}
		</div>
	)
}
