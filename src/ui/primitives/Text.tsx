import type { ComponentProps, ElementType } from 'react'
import { cn } from '@/ui/cn'

const sizeStyles = {
	'2xs': 'text-[11px]',
	xs: 'text-xs',
	sm: 'text-sm',
	base: 'text-base',
	lg: 'text-lg',
	xl: 'text-xl',
	'2xl': 'text-2xl',
	'3xl': 'text-3xl',
}
const toneStyles = {
	default: 'text-foreground',
	muted: 'text-muted-foreground',
	grit: 'text-grit',
	inherit: '',
}
const weightStyles = {
	normal: 'font-normal',
	medium: 'font-medium',
	semibold: 'font-semibold',
	bold: 'font-bold',
}

type TextProps<E extends ElementType> = {
	as?: E
	size?: keyof typeof sizeStyles
	tone?: keyof typeof toneStyles
	weight?: keyof typeof weightStyles
	serif?: boolean
	italic?: boolean
	mono?: boolean
	caps?: boolean
	/** Tighter letter spacing, for headings. */
	tight?: boolean
	truncate?: boolean
} & Omit<ComponentProps<E>, 'as'>

/** Text in the site's type scale. Renders a `span` unless told otherwise. */
export function Text<E extends ElementType = 'span'>({
	as,
	size,
	tone = 'inherit',
	weight,
	serif = false,
	italic = false,
	mono = false,
	caps = false,
	tight = false,
	truncate = false,
	className,
	...props
}: TextProps<E>) {
	const Element: ElementType = as ?? 'span'
	return (
		<Element
			className={cn(
				size && sizeStyles[size],
				toneStyles[tone],
				weight && weightStyles[weight],
				serif && 'font-crimson',
				italic && 'italic',
				mono && 'font-mono tabular-nums',
				caps && 'uppercase',
				tight && 'tracking-tight',
				truncate && 'truncate',
				className,
			)}
			{...props}
		/>
	)
}
