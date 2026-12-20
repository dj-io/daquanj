import { Text } from '@/ui/primitives/Text'

type PostPagerShareProps = { onClick: () => void; children: string }

export function PostPagerShare({ onClick, children }: PostPagerShareProps) {
	return (
		<Text
			as='button'
			type='button'
			onClick={onClick}
			aria-live='polite'
			size='sm'
			tone='muted'
			mono
			caps
			spaced
			className='self-start transition-colors hover:text-foreground'
		>
			{children}
		</Text>
	)
}
