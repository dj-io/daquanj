import { cn } from '@/ui/cn'
import { CircleImage } from '@/ui/media/CircleImage'
import { Text } from '@/ui/primitives/Text'

const sizeStyles = { sm: 'size-5 ring-1', md: 'size-7 ring-2' }

type AvatarProps = {
	/** A photo; without one, the initial shows on a coloured disc. */
	image?: string
	initial: string
	size?: keyof typeof sizeStyles
}

/** A person's photo or initial in a circle, ringed to sit over others. */
export function Avatar({ image, initial, size = 'md' }: AvatarProps) {
	const sizing = cn(sizeStyles[size], 'ring-background')
	if (image) {
		return <CircleImage src={image} alt='' width={48} height={48} className={sizing} />
	}

	return (
		<Text
			className={cn(
				'flex items-center justify-center rounded-full bg-grit text-[11px] font-semibold text-background',
				sizing,
			)}
		>
			{initial}
		</Text>
	)
}
