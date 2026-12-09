import Image from 'next/image'
import Jac from '@/ui/icons/Jac'

/** Project icons, by project name. */
export const PROJECT_ICON_MAP = {
	'Grit': () => <Image src='/images/grit-icon-macOS-Dark-1x.png' alt='Grit' width={20} height={20} />,
	'Waterfield': () => (
		<Image
			src='/images/waterfield-icon.png'
			alt='Waterfield'
			width={16}
			height={16}
			className='rounded-sm'
		/>
	),
	'Per Scholas': () => (
		<Image
			src='/images/perscholas-icon.png'
			alt='Per Scholas'
			width={16}
			height={16}
			className='rounded-sm'
		/>
	),
	'JAC': () => <Jac className='w-4 h-4 md:w-5 md:h-5' />,
}
