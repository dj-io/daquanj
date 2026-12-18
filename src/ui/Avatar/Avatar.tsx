import { cn } from '@/ui/cn'
import { CircleImage } from '@/ui/media/CircleImage'
import { Text } from '@/ui/primitives/Text'

const sizeStyles = { sm: 'size-5 ring-1', md: 'size-7 ring-2' }

type AvatarProps = {
	image?: string
	initial: string
	size?: keyof typeof sizeStyles
}

export function Avatar({ image, initial, size = 'md' }: AvatarProps) {
	const sizing = cn(sizeStyles[size], 'ring-background')
	if (image) {
		return <CircleImage src={image} alt='' width={48} height={48} className={sizing} />
	}

	return (
		<Text
			size='2xs'
			className={cn(
				'flex items-center justify-center rounded-full',
				'bg-grit font-semibold text-white',
				sizing,
			)}
		>
			{initial}
		</Text>
	)
}
