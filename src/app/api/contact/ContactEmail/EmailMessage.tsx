import { EMAIL_THEME } from '@/app/api/contact/ContactEmail/emailTheme'

/** The visitor's message, line breaks kept. */
export function EmailMessage({ children }: { children: string }) {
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
