import Image from 'next/image'
import type { ComponentProps } from 'react'

type IconImageProps = Omit<ComponentProps<typeof Image>, 'className' | 'alt'>

/**
 * A small logo with softened corners, beside a link's text. It repeats that
 * text, so screen readers skip it (empty alt).
 */
export function IconImage(props: IconImageProps) {
	return <Image alt='' className='rounded-sm' {...props} />
}
