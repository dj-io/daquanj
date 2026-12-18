'use client'

import { usePathname } from 'next/navigation'
import { captureEvent } from '@/analytics/captureEvent'
import { SwatchLink } from '@/ui/SwatchButton/SwatchLink'
import { useHeroHash } from '@/home/Hero/useHeroHash'
import { HERO_EMAIL_COPY } from '@/home/Hero/HeroTitle/HeroHeading/HeroEmail/heroEmailCopy'
import { LETS_TALK_COPY } from '@/site/Header/LetsTalk/letsTalkCopy'
import { letsTalkInterest } from '@/site/Header/LetsTalk/letsTalkInterest'

// On the home page it toggles `#contact` in place; elsewhere it links to the
// home page at `#contact`.
function hrefFor(onHome: boolean, open: boolean, slug: string) {
	if (!onHome) return `/#${slug}`
	return open ? '#' : `#${slug}`
}

export function LetsTalk() {
	const onHome = usePathname() === '/'
	const hash = useHeroHash()
	const { slug } = HERO_EMAIL_COPY
	const open = onHome && hash === slug

	return (
		<SwatchLink
			href={hrefFor(onHome, open, slug)}
			label={open ? LETS_TALK_COPY.back : LETS_TALK_COPY.talk}
			swatch='apollo'
			onClick={() =>
				captureEvent(open ? 'contact_talk_closed' : 'contact_talk_requested')
			}
			onPointerEnter={letsTalkInterest.show}
			onFocus={letsTalkInterest.show}
		/>
	)
}
