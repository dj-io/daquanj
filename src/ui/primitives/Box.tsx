import type { ComponentProps, ElementType } from 'react'
import { cn } from '@/ui/cn'

type BoxProps<E extends ElementType> = {
	as?: E
} & Omit<ComponentProps<E>, 'as'>

export function Box<E extends ElementType = 'div'>({
	as,
	className,
	...props
}: BoxProps<E>) {
	const Element: ElementType = as ?? 'div'
	return <Element className={cn(className)} {...props} />
}
