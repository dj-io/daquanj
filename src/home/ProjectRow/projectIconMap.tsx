import Image from 'next/image'
import Jac from '@/ui/icons/Jac'
import { IconImage } from '@/ui/media/IconImage'

/** Project icons, by project name. */
export const PROJECT_ICON_MAP = {
	'Grit': () => <Image src='/images/grit-icon-macOS-Dark-1x.png' alt='Grit' width={20} height={20} />,
	'Waterfield': () => (
		<IconImage src='/images/waterfield-icon.png' alt='Waterfield' width={16} height={16} />
	),
	'Per Scholas': () => (
		<IconImage src='/images/perscholas-icon.png' alt='Per Scholas' width={16} height={16} />
	),
	'JAC': () => <Jac className='w-4 h-4 md:w-5 md:h-5' />,
}
