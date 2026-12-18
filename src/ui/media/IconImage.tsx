import Image from 'next/image'
import type { ComponentProps } from 'react'

export function IconImage({ alt, ...props }: Omit<ComponentProps<typeof Image>, 'className'>) {
	return <Image alt={alt} className='rounded-sm' {...props} />
}
