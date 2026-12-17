import Link from 'next/link'
import type { ComponentProps } from 'react'
import { Button } from '@/ui/shadcn/button'
import { SwatchFrame } from '@/ui/SwatchButton/SwatchFrame'
import { SwatchLabel } from '@/ui/SwatchButton/SwatchLabel'

type SwatchLinkProps = {
	label: string
	/** A page (`/writing`, `/#contact`), or a place on this one (`#contact`). */
	href: string
	swatch: ComponentProps<typeof SwatchFrame>['swatch']
	/** Places the action among its siblings. */
	className?: string
} & Omit<ComponentProps<'a'>, 'className' | 'children' | 'href'>

/**
 * A coloured square beside a bold, uppercase text link, drawn like the
 * swatch button; being a link, the browser shows where it goes. A place
 * on this page is a plain link the browser follows itself; another page
 * goes through the router.
 */
export function SwatchLink({
	label,
	href,
	swatch,
	className,
	...linkProps
}: SwatchLinkProps) {
	const inPage = href.startsWith('#')

	return (
		<SwatchFrame swatch={swatch} className={className}>
			<Button
				asChild
				variant='ghost'
				size='icon'
				className='flex items-center justify-between'
			>
				{inPage ? (
					<a href={href} {...linkProps}>
						<SwatchLabel>{label}</SwatchLabel>
					</a>
				) : (
					<Link href={href} {...linkProps}>
						<SwatchLabel>{label}</SwatchLabel>
					</Link>
				)}
			</Button>
		</SwatchFrame>
	)
}
