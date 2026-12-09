import type { ContactMessage } from '@/site/Header/ContactDialog/ContactMessage'
import { EmailCard } from '@/app/api/contact/ContactEmail/EmailCard'
import { EmailFooter } from '@/app/api/contact/ContactEmail/EmailFooter'
import { EmailMessage } from '@/app/api/contact/ContactEmail/EmailMessage'
import { EMAIL_THEME } from '@/app/api/contact/ContactEmail/emailTheme'

type ContactEmailProps = Omit<ContactMessage, 'name'> & { name?: string }

/** The email the site's owner gets when someone uses the contact form. */
export function ContactEmail({ name, email, message }: ContactEmailProps) {
	return (
		<div
			style={{
				backgroundColor: EMAIL_THEME.page,
				color: EMAIL_THEME.ink,
				fontFamily: EMAIL_THEME.font,
				maxWidth: '600px',
				margin: '0 auto',
				boxSizing: 'border-box',
				position: 'relative',
			}}
		>
			<div style={{ padding: '24px' }}>
				<h1
					style={{
						fontSize: '18px',
						fontWeight: 500,
						color: EMAIL_THEME.ink,
						margin: '0 0 12px 0',
						lineHeight: '1.3',
					}}
				>
					Someone reached out
				</h1>
				<EmailCard label='From' style={{ marginBottom: '14px' }}>
					<div
						style={{ fontSize: '13px', color: EMAIL_THEME.ink, lineHeight: '1.5' }}
					>
						{name ? `${name} · ` : ''}
						{email}
					</div>
				</EmailCard>
				<EmailCard label='Message'>
					<EmailMessage>{message}</EmailMessage>
				</EmailCard>
				<div
					style={{
						marginTop: '18px',
						fontSize: '12px',
						color: EMAIL_THEME.inkMuted,
						lineHeight: '1.6',
					}}
				>
					Reply directly to this email to respond (Reply-To is set to the
					sender).
				</div>
			</div>
			<EmailFooter />
		</div>
	)
}
