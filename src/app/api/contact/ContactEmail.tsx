import { EmailBody } from '@/ui/email/EmailBody'
import { EmailCard } from '@/ui/email/EmailCard'
import { EmailFooter } from '@/ui/email/EmailFooter'
import { EmailHeading } from '@/ui/email/EmailHeading'
import { EmailPreformatted } from '@/ui/email/EmailPreformatted'
import { EmailSection } from '@/ui/email/EmailSection'
import { EmailText } from '@/ui/email/EmailText'
import type { ContactMessage } from '@/site/Header/Contact/ContactMessage'
import { CONTACT_EMAIL_COPY } from '@/app/api/contact/contactEmailCopy'

type ContactEmailProps = Omit<ContactMessage, 'name'> & { name?: string }

/** The email the site's owner gets when someone uses the contact form. */
export function ContactEmail({ name, email, message }: ContactEmailProps) {
	return (
		<EmailBody>
			<EmailSection>
				<EmailHeading>{CONTACT_EMAIL_COPY.heading}</EmailHeading>
				<EmailCard label={CONTACT_EMAIL_COPY.from} spaced>
					<EmailText variant='body'>
						{name ? `${name} · ` : ''}
						{email}
					</EmailText>
				</EmailCard>
				<EmailCard label={CONTACT_EMAIL_COPY.message}>
					<EmailPreformatted>{message}</EmailPreformatted>
				</EmailCard>
				<EmailText variant='note'>{CONTACT_EMAIL_COPY.replyNote}</EmailText>
			</EmailSection>
			<EmailFooter>{CONTACT_EMAIL_COPY.footer}</EmailFooter>
		</EmailBody>
	)
}
