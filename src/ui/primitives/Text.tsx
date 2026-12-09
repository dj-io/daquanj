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
	/** 13px: dates, topics and other meta lines. */
	caption: 'text-[13px]',
	/** An article's body size. */
	prose: 'text-[1.05rem]',
}
const toneStyles = {
	default: 'text-foreground',
	muted: 'text-muted-foreground',
	/** Body text a shade softer than headings. */
	soft: 'text-foreground/90',
	grit: 'text-grit',
	/** The resting colour of the site's links. */
	link: 'text-grit dark:text-[#9CA3AF]',
	accent: 'text-blog-accent',
	/** Light text over an always-dark cover. */
	inverse: 'text-white/80',
	/** A separator or disabled label, half seen. */
	faint: 'opacity-50',
	inherit: '',
}
const alignStyles = { left: 'text-left', center: 'text-center', right: 'text-right' }
const leadingStyles = {
	none: 'leading-none',
	snug: 'leading-snug',
	normal: 'leading-6',
	relaxed: 'leading-relaxed',
	/** A summary under a title. */
	lead: 'leading-7',
	/** Long-form reading. */
	prose: 'leading-[1.7]',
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
	/** Tighter letter spacing, for headings. */
	tight?: boolean
	truncate?: boolean
	/** Figures of equal width, for numbers that line up. */
	tabular?: boolean
	nowrap?: boolean
} & Omit<ComponentProps<E>, 'as'>

/** Text in the site's type scale. Renders a `span` unless told otherwise. */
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
				toneStyles[tone],
				weight && weightStyles[weight],
				align && alignStyles[align],
				serif && 'font-crimson',
				italic && 'italic',
				mono && 'font-mono tabular-nums',
				caps && 'uppercase',
				tight && 'tracking-tight',
				truncate && 'truncate',
				tabular && 'tabular-nums',
				nowrap && 'whitespace-nowrap',
				className,
				// Last: a font size in className would otherwise reset it.
				leading && leadingStyles[leading],
			)}
			{...props}
		/>
	)
}
