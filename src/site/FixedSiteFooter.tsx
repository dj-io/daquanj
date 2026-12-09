import { BottomBlur } from '@/ui/layout/BottomBlur'
import { FadeIn } from '@/ui/motion/FadeIn'
import { INTRO_FADE } from '@/site/intro/introFade'
import { SiteFooter } from '@/site/SiteFooter/SiteFooter'

/**
 * The footer pinned to the bottom of the viewport, over a blurred fade, both
 * fading in once the intro is done.
 */
export function FixedSiteFooter() {
	return (
		<>
			<FadeIn delay={INTRO_FADE.delay} className='fixed bottom-0 left-0 right-0 z-20'>
				<SiteFooter />
			</FadeIn>
			<BottomBlur fadeInDelay={INTRO_FADE.delay} />
		</>
	)
}
