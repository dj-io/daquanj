import type { ComponentProps, ComponentType } from 'react'
import { brandColors, type BrandColors } from '@/ui/brandColors'
import { cn } from '@/ui/cn'
import { IconHandle } from '@/ui/IconLink/IconHandle'
import { iconLinkClass } from '@/ui/IconLink/iconLinkClass'

type IconAnchorProps = {
	/** A place on this page: `#jac`. */
	href: `#${string}`
	handle: string
	/** Whether it's the place the page is showing. */
	current: boolean
	/** The colour it takes under the pointer. */
	brand: BrandColors
	size?: Parameters<typeof iconLinkClass>[0]
	icon?: ComponentType<{ className?: string }>
} & Omit<ComponentProps<'a'>, 'href'>

/**
 * A link to a place on this page, drawn like an icon link: lit while it's
 * current, and in its brand's colour under the pointer. Being a link, the
 * browser shows where it goes.
 */
export function IconAnchor({
	href,
	handle,
	current,
	brand,
	icon,
	size = 'inherit',
	className,
	...props
}: IconAnchorProps) {
	return (
		<a
			href={href}
			aria-current={current ? 'true' : undefined}
			className={cn(iconLinkClass(size, current, 'brand'), className)}
			style={brandColors(brand)}
			{...props}
		>
			<IconHandle handle={handle} icon={icon} />
		</a>
	)
}
