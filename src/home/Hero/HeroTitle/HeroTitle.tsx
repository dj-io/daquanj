'use client'

import { Stack } from '@/ui/primitives/Stack'
import { HeroEmblem } from '@/home/Hero/HeroTitle/HeroEmblem/HeroEmblem'
import { HeroHeading } from '@/home/Hero/HeroTitle/HeroHeading/HeroHeading'
import type { ProjectPick } from '@/home/ProjectRow/ProjectPick'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

type HeroTitleProps = {
	season?: Season
	picked?: ProjectPick
	showingEmail: boolean
	onUnpick: () => void
}

export function HeroTitle({
	season,
	picked,
	showingEmail,
	onUnpick,
}: HeroTitleProps) {
	return (
		<Stack
			align='center'
			justify='center'
			textAlign='center'
			className='z-10 w-full max-w-4xl gap-18'
		>
			<HeroEmblem
				season={season}
				gazeTarget={picked?.element}
				onPress={picked || showingEmail ? onUnpick : undefined}
			/>
			<HeroHeading
				project={picked?.project}
				showingEmail={showingEmail}
			/>
		</Stack>
	)
}
