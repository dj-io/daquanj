'use client'

import { SearchIcon, XIcon } from 'lucide-react'
import { cn } from '@/ui/cn'
import { PILL_STYLES } from '@/ui/form/pillStyles'

type SearchFieldProps = {
	value: string
	onChange: (value: string) => void
	/** Read by screen readers in place of a visible label. */
	label: string
	placeholder?: string
	className?: string
}

/** A rounded search box with a clear button once something's typed. */
export function SearchField({
	value,
	onChange,
	label,
	placeholder = 'Search',
	className,
}: SearchFieldProps) {
	return (
		<label className={cn('relative block', className)}>
			<span className='sr-only'>{label}</span>
			<SearchIcon className='pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground' />
			<input
				type='search'
				value={value}
				onChange={(event) => onChange(event.target.value)}
				placeholder={placeholder}
				className={cn(
					PILL_STYLES,
					'w-full border-foreground/25',
					'pl-8 placeholder:text-muted-foreground',
					value ? 'pr-8' : 'pr-3.5',
					'transition-colors',
					'focus-visible:border-foreground/50 focus-visible:ring-ring/40 focus-visible:ring-[3px]',
					'[&::-webkit-search-cancel-button]:hidden',
				)}
			/>
			{value ? (
				<button
					type='button'
					aria-label='Clear search'
					onClick={() => onChange('')}
					className='absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground transition-colors hover:text-foreground'
				>
					<XIcon className='size-3.5' />
				</button>
			) : null}
		</label>
	)
}
