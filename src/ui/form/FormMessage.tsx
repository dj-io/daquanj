import { Text } from '@/ui/primitives/Text'

const toneStyles = {
	error: 'text-red-500',
	success: 'text-emerald-500',
}

type FormMessageProps = {
	tone: keyof typeof toneStyles
	children: string
}

/** A line under a form saying how the submission went. */
export function FormMessage({ tone, children }: FormMessageProps) {
	return (
		<Text as='p' size='xs' className={toneStyles[tone]}>
			{children}
		</Text>
	)
}
