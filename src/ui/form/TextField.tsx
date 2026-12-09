import { useId, type ComponentProps } from 'react'
import { Box } from '@/ui/primitives/Box'
import { FieldLabel } from '@/ui/form/FieldLabel'
import { FIELD_CONTROL_STYLES } from '@/ui/form/fieldControlStyles'

type TextFieldProps = { label: string } & ComponentProps<'input'>

/** A labelled single-line input. */
export function TextField({ label, id, ...inputProps }: TextFieldProps) {
	const fallbackId = useId()
	const inputId = id ?? fallbackId

	return (
		<Box>
			<FieldLabel htmlFor={inputId}>{label}</FieldLabel>
			<input id={inputId} className={FIELD_CONTROL_STYLES} {...inputProps} />
		</Box>
	)
}
