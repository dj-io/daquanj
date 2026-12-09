import Link from 'next/link'
import { Box } from '@/ui/primitives/Box'
import { Text } from '@/ui/primitives/Text'

const ACTION_STYLES = 'transition-opacity hover:opacity-70'

type PagerActionProps = {
	children: string
} & (
	| { href?: string; onClick?: never }
	| { onClick: () => void; href?: never }
)

/**
 * An item in the pager: a link with `href`, a button with `onClick`, or,
 * with neither, a dimmed label for a step that isn't there.
 */
export function PagerAction({ href, onClick, children }: PagerActionProps) {
	if (href) {
		return (
			<Link href={href} className={ACTION_STYLES}>
				{children}
			</Link>
		)
	}
	if (onClick) {
		return (
			<Box as='button' type='button' onClick={onClick} className={ACTION_STYLES}>
				{children}
			</Box>
		)
	}
	return <Text className='opacity-35'>{children}</Text>
}
