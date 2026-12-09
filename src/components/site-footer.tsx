'use client'

import { usePathname } from 'next/navigation'
import {
	CAREER_START_YEAR,
	SOCIAL_LINKS,
	WRITING_PATH,
	YOE_GAP_YEARS,
} from '@/lib/constants'
import type { SocialLink } from '@/lib/types'
import { cn } from '@/lib/utils'
import { SOCIAL_ICON_MAP } from './social-icons'
import { SocialLinks } from './social-links'
import { motion, type HTMLMotionProps } from 'motion/react'

interface SiteFooterProps extends Omit<HTMLMotionProps<'footer'>, 'children'> {
	variant?: 'fixed' | 'page'
}

const HOME_LINK = {
	name: 'Home',
	url: '/',
	handle: 'HOME',
	internal: true as const,
}

function FooterContent({ links }: { links: SocialLink[] }) {
	const year = new Date().getFullYear()
	const yoe = year - CAREER_START_YEAR - YOE_GAP_YEARS

	return (
		<div className='w-full px-4 sm:px-6 pt-8 pb-4 sm:pb-6 text-center'>
			<SocialLinks
				// Mobile: wrap + center. sm and up: span edge to edge.
				className='w-full flex-wrap gap-y-2 text-sm sm:justify-between'
				LINKS={links}
				iconMap={SOCIAL_ICON_MAP}
				trailing={
					<span className='uppercase text-grit dark:text-[#9CA3AF]'>
						Da&apos;Quan Johnson · {yoe} YOE &copy; {year}
					</span>
				}
			/>
		</div>
	)
}

export function SiteFooter({
	className,
	variant = 'page',
	...motionProps
}: SiteFooterProps) {
	const pathname = usePathname()
	const onWriting = pathname.startsWith(WRITING_PATH)
	const links = onWriting
		? SOCIAL_LINKS.map((link) =>
				link.name === 'Writing' ? HOME_LINK : link,
			)
		: SOCIAL_LINKS

	if (variant === 'fixed') {
		return (
			<motion.footer
				className={cn('fixed bottom-0 left-0 right-0 z-20', className)}
				{...motionProps}
			>
				<FooterContent links={links} />
			</motion.footer>
		)
	}

	return (
		<footer className={cn('mt-auto', className)}>
			<FooterContent links={links} />
		</footer>
	)
}
