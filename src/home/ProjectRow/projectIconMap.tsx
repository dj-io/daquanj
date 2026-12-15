import Image from 'next/image'
import { IconImage } from '@/ui/media/IconImage'
import { TintedMark } from '@/ui/media/TintedMark'

/** Project icons beside their links, by project name. */
export const PROJECT_ICON_MAP = {
	'Grit': () => (
		<Image
			src='/images/grit-icon-macOS-Dark-1x.png'
			alt='Grit'
			width={20}
			height={20}
		/>
	),
	'Waterfield': () => (
		<IconImage
			src='/images/waterfield-icon.png'
			alt='Waterfield'
			width={16}
			height={16}
		/>
	),
	'Per Scholas': () => (
		<IconImage
			src='/images/perscholas-icon.png'
			alt='Per Scholas'
			width={16}
			height={16}
		/>
	),
	// The mark is drawn in black: tinted, it takes the theme's colour.
	'JAC': () => (
		<TintedMark
			src='/images/jac-mark-top-down.png'
			className='size-4 md:size-5'
		/>
	),
}
