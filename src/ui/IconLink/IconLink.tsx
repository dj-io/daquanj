'use client'

import Link from 'next/link'
import type { ComponentProps, ComponentType } from 'react'
import { usePathname } from 'next/navigation'
import { brandColors, type BrandColors } from '@/ui/brandColors'
import { cn } from '@/ui/cn'
import { IconHandle } from '@/ui/IconLink/IconHandle'
import { iconLinkClass } from '@/ui/IconLink/iconLinkClass'
import type { NavLink } from '@/ui/IconLink/NavLink'

type IconLinkProps = {
	link: NavLink
	brand: BrandColors
	size?: Parameters<typeof iconLinkClass>[0]
	icon?: ComponentType<{ className?: string }>
} & Omit<ComponentProps<typeof Link>, 'href'>

export function IconLink({
	link,
	brand,
	icon,
	size = 'inherit',
	className,
	...props
}: IconLinkProps) {
	const pathname = usePathname()
	const active = Boolean(
		link.internal &&
			(pathname === link.url || pathname.startsWith(`${link.url}/`)),
	)

	return (
		<Link
			href={link.url}
			target={link.internal ? undefined : '_blank'}
			rel={link.internal ? undefined : 'noopener noreferrer'}
			className={cn(iconLinkClass(size, active), className)}
			style={brandColors(brand)}
			{...props}
		>
			<IconHandle handle={link.handle} icon={icon} />
		</Link>
	)
}
