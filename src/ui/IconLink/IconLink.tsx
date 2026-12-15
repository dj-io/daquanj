'use client'

import Link from 'next/link'
import type { ComponentProps, ComponentType } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/ui/cn'
import { IconHandle } from '@/ui/IconLink/IconHandle'
import { iconLinkClass } from '@/ui/IconLink/iconLinkClass'
import type { NavLink } from '@/ui/IconLink/NavLink'

type IconLinkProps = {
	link: NavLink
	size?: Parameters<typeof iconLinkClass>[0]
	icon?: ComponentType<{ className?: string }>
} & Omit<ComponentProps<typeof Link>, 'href'>

/**
 * A link drawn as its icon and handle. Internal links open in place and
 * light up while their page is open; external ones open a new tab.
 */
export function IconLink({
	link,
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
			{...props}
		>
			<IconHandle handle={link.handle} icon={icon} />
		</Link>
	)
}
