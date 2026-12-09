import Link from 'next/link'
import { Box } from '@/ui/primitives/Box'

const ACTION_STYLES = 'transition-opacity hover:opacity-70'

type FloatingBarActionProps = {
	children: string
} & (
	| { href?: string; onClick?: never }
	| { onClick: () => void; href?: never }
)

/**
 * An item in a floating bar: a link with `href`, a button with `onClick`, or,
 * with neither, a disabled button for a step that isn't there.
 */
export function FloatingBarAction({ href, onClick, children }: FloatingBarActionProps) {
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
	return (
		<Box as='button' type='button' disabled className='opacity-35'>
			{children}
		</Box>
	)
}
