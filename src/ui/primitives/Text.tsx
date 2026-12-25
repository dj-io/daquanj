import type { ComponentProps, ElementType } from 'react'
import { cn } from '@/ui/cn'

const sizeStyles = {
	'3xs': 'text-[0.65rem]',
	'2xs': 'text-[11px]',
	xs: 'text-xs',
	sm: 'text-sm',
	base: 'text-base',
	lg: 'text-lg',
	xl: 'text-xl',
	'2xl': 'text-2xl',
	'3xl': 'text-3xl',
	caption: 'text-[13px]',
	prose: 'text-[1.05rem]',
	subtitle: 'text-[1.15rem]',
	display: 'text-3xl md:text-[2.5rem]',
	title: 'text-[2.35rem] sm:text-5xl',
}
const toneStyles = {
	default: 'text-foreground',
	muted: 'text-muted-foreground',
	soft: 'text-foreground/90',
	grit: 'text-grit',
	link: 'text-link',
	accent: 'text-blog-accent',
	inverse: 'text-white/80',
	faint: 'opacity-50',
	inherit: '',
}
const alignStyles = {
	left: 'text-left',
	center: 'text-center',
	right: 'text-right',
}
const leadingStyles = {
	none: 'leading-none',
	snug: 'leading-snug',
	normal: 'leading-6',
	relaxed: 'leading-relaxed',
	lead: 'leading-7',
	prose: 'leading-[1.7]',
	title: 'leading-[1.12]',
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
	align?: keyof typeof alignStyles
	leading?: keyof typeof leadingStyles
	serif?: boolean
	italic?: boolean
	mono?: boolean
	caps?: boolean
	tight?: boolean
	spaced?: boolean
	truncate?: boolean
	tabular?: boolean
	nowrap?: boolean
} & Omit<ComponentProps<E>, 'as'>

export function Text<E extends ElementType = 'span'>({
	as,
	size,
	tone = 'inherit',
	weight,
	align,
	leading,
	serif = false,
	italic = false,
	mono = false,
	caps = false,
	tight = false,
	spaced = false,
	truncate = false,
	tabular = false,
	nowrap = false,
	className,
	...props
}: TextProps<E>) {
	const Element: ElementType = as ?? 'span'
	return (
		<Element
			className={cn(
				size && sizeStyles[size],
				leading && leadingStyles[leading],
				toneStyles[tone],
				weight && weightStyles[weight],
				align && alignStyles[align],
				serif && 'font-crimson',
				italic && 'italic',
				mono && 'font-mono tabular-nums',
				caps && 'uppercase',
				tight && 'tracking-tight',
				spaced && 'tracking-[0.1em]',
				truncate && 'truncate',
				tabular && 'tabular-nums',
				nowrap && 'whitespace-nowrap',
				className,
			)}
			{...props}
		/>
	)
}
