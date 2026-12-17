import { CopyButton } from '@/ui/CopyButton/CopyButton'
import { DashedLink } from '@/ui/primitives/DashedLink'
import { HERO_EMAIL_COPY } from '@/home/Hero/HeroTitle/HeroHeading/HeroEmail/heroEmailCopy'

/**
 * The hero's statement as an invitation to talk: your address, which
 * opens their mail app, or copies.
 */
export function HeroEmail() {
	const { address } = HERO_EMAIL_COPY
	if (!address) return HERO_EMAIL_COPY.title

	return (
		<>
			{`${HERO_EMAIL_COPY.title}\n${HERO_EMAIL_COPY.before}`}
			<DashedLink href={`mailto:${address}`}>{address}</DashedLink>
			{HERO_EMAIL_COPY.between}
			<CopyButton
				text={address}
				label={HERO_EMAIL_COPY.copy}
				copiedLabel={HERO_EMAIL_COPY.copied}
			/>
			{HERO_EMAIL_COPY.after}
		</>
	)
}
