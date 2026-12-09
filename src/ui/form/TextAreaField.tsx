import { useId, type ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { FieldLabel } from '@/ui/form/FieldLabel'
import { FIELD_CONTROL_STYLES } from '@/ui/form/fieldControlStyles'

type TextAreaFieldProps = { label: string } & ComponentProps<'textarea'>

/** A labelled multi-line input. */
export function TextAreaField({ label, id, ...textAreaProps }: TextAreaFieldProps) {
	const fallbackId = useId()
	const textAreaId = id ?? fallbackId

	return (
		<Box>
			<FieldLabel htmlFor={textAreaId}>{label}</FieldLabel>
			<textarea
				id={textAreaId}
				className={cn(FIELD_CONTROL_STYLES, 'min-h-[80px]')}
				{...textAreaProps}
			/>
		</Box>
	)
}
