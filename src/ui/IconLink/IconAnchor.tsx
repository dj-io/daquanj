import type { ComponentProps, ComponentType } from 'react'
import { brandColors, type BrandColors } from '@/ui/brandColors'
import { cn } from '@/ui/cn'
import { IconHandle } from '@/ui/IconLink/IconHandle'
import { iconLinkClass } from '@/ui/IconLink/iconLinkClass'

type IconAnchorProps = {
	href: `#${string}`
	handle: string
	current: boolean
	brand: BrandColors
	size?: Parameters<typeof iconLinkClass>[0]
	icon?: ComponentType<{ className?: string }>
} & Omit<ComponentProps<'a'>, 'href'>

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
