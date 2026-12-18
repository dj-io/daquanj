import Link from 'next/link'
import type { ComponentProps } from 'react'
import { Button } from '@/ui/shadcn/button'
import { SwatchFrame } from '@/ui/SwatchButton/SwatchFrame'
import { SwatchLabel } from '@/ui/SwatchButton/SwatchLabel'

type SwatchLinkProps = {
	label: string
	href: string
	swatch: ComponentProps<typeof SwatchFrame>['swatch']
	className?: string
} & Omit<ComponentProps<'a'>, 'className' | 'children' | 'href'>

// A place on this page is a plain link the browser follows itself; another page
// goes through the router.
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
