import { EMAIL_THEME } from '@/ui/email/emailTheme'

/** Text set as written, line breaks kept, in the email's font. */
export function EmailPreformatted({ children }: { children: string }) {
	return (
		<pre
			style={{
				margin: 0,
				whiteSpace: 'pre-wrap',
				wordBreak: 'break-word',
				fontSize: '13px',
				lineHeight: '1.6',
				color: EMAIL_THEME.ink,
				fontFamily: 'inherit',
			}}
		>
			{children}
		</pre>
	)
}
