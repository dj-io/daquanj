import { EmailBody } from '@/ui/email/EmailBody'
import { EmailCard } from '@/ui/email/EmailCard'
import { EmailFooter } from '@/ui/email/EmailFooter'
import { EmailHeading } from '@/ui/email/EmailHeading'
import { EmailPreformatted } from '@/ui/email/EmailPreformatted'
import { EmailSection } from '@/ui/email/EmailSection'
import { EmailText } from '@/ui/email/EmailText'
import type { ContactMessage } from '@/site/Header/Contact/ContactMessage'

type ContactEmailProps = Omit<ContactMessage, 'name'> & { name?: string }

/** The email the site's owner gets when someone uses the contact form. */
export function ContactEmail({ name, email, message }: ContactEmailProps) {
	return (
		<EmailBody>
			<EmailSection>
				<EmailHeading>Someone reached out</EmailHeading>
				<EmailCard label='From' spaced>
					<EmailText variant='body'>
						{name ? `${name} · ` : ''}
						{email}
					</EmailText>
				</EmailCard>
				<EmailCard label='Message'>
					<EmailPreformatted>{message}</EmailPreformatted>
				</EmailCard>
				<EmailText variant='note'>
					Reply directly to this email to respond (Reply-To is set to the
					sender).
				</EmailText>
			</EmailSection>
			<EmailFooter>DaquanJ · Contact Form</EmailFooter>
		</EmailBody>
	)
}
