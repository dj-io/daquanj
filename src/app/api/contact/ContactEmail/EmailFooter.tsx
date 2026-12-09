import { EMAIL_THEME } from '@/app/api/contact/ContactEmail/emailTheme'

/** The email's sign-off line. */
export function EmailFooter() {
	return (
		<div
			style={{
				borderTop: `1px solid ${EMAIL_THEME.rule}`,
				padding: '18px 24px 26px 24px',
				textAlign: 'center',
				fontSize: '12px',
				color: EMAIL_THEME.inkFaint,
			}}
		>
			DaquanJ · Contact Form
		</div>
	)
}
