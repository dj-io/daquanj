import type { ReactNode } from 'react'
import { brandColors, type BrandColors } from '@/ui/brandColors'
import { Text } from '@/ui/primitives/Text'

type BrandInkProps = {
	brand: BrandColors
	children: ReactNode
}

export function BrandInk({ brand, children }: BrandInkProps) {
	return (
		<Text
			className='text-(--brand-light) dark:text-(--brand-dark)'
			style={brandColors(brand)}
		>
			{children}
		</Text>
	)
}
