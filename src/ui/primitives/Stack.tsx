import type { ComponentProps, ElementType } from 'react'
import { cn } from '@/ui/cn'

const directionStyles = {
	row: 'flex-row',
	column: 'flex-col',
	/** A column on phones, a row from tablet width up. */
	columnThenRow: 'flex-col md:flex-row',
}
const gapStyles = {
	none: 'gap-0',
	xs: 'gap-1',
	sm: 'gap-2',
	md: 'gap-4',
	lg: 'gap-6',
	xl: 'gap-10',
}
const alignStyles = {
	start: 'items-start',
	center: 'items-center',
	end: 'items-end',
	baseline: 'items-baseline',
	stretch: 'items-stretch',
}
const textAlignStyles = { center: 'text-center' }
const justifyStyles = {
	start: 'justify-start',
	center: 'justify-center',
	end: 'justify-end',
	between: 'justify-between',
}

type StackProps<E extends ElementType> = {
	as?: E
	direction?: keyof typeof directionStyles
	gap?: keyof typeof gapStyles
	align?: keyof typeof alignStyles
	justify?: keyof typeof justifyStyles
	wrap?: boolean
	/** Aligns the text inside, not the children. */
	textAlign?: keyof typeof textAlignStyles
} & Omit<ComponentProps<E>, 'as'>

/** A flex container: lays its children out in a row or column. */
export function Stack<E extends ElementType = 'div'>({
	as,
	direction = 'column',
	gap = 'none',
	align,
	justify,
	wrap = false,
	textAlign,
	className,
	...props
}: StackProps<E>) {
	const Element: ElementType = as ?? 'div'
	return (
		<Element
			className={cn(
				'flex',
				directionStyles[direction],
				gapStyles[gap],
				align && alignStyles[align],
				justify && justifyStyles[justify],
				wrap && 'flex-wrap',
				textAlign && textAlignStyles[textAlign],
				className,
			)}
			{...props}
		/>
	)
}
