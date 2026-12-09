'use client'

import Link from 'next/link'
import type { ComponentProps, ComponentType } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/ui/cn'
import type { NavLink } from '@/ui/IconLink/NavLink'

const sizeStyles = { inherit: '', lg: 'text-lg' }

type IconLinkProps = {
	link: NavLink
	size?: keyof typeof sizeStyles
	icon?: ComponentType<{ className?: string }>
} & Omit<ComponentProps<typeof Link>, 'href'>

/**
 * A link drawn as its icon and handle. Internal links open in place and
 * light up while their page is open; external ones open a new tab.
 */
export function IconLink({
	link,
	icon: Icon,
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
			className={cn(
				'flex items-center gap-2 transition-colors duration-300',
				sizeStyles[size],
				active ? 'text-foreground' : 'text-grit dark:text-[#9CA3AF]',
				'hover:text-foreground dark:hover:text-white',
				className,
			)}
			{...props}
		>
			{Icon && <Icon className='w-3 h-3 md:w-4 md:h-4' />}
			<span>{link.handle}</span>
		</Link>
	)
}
