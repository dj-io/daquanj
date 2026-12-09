import { Button } from '@/ui/shadcn/button'
import { Stack } from '@/ui/primitives/Stack'
import { CONTACT_DIALOG_COPY } from '@/site/Header/ContactDialog/contactDialogCopy'

type ContactDialogActionsProps = {
	submitting: boolean
	onCancel: () => void
}

/** Cancel and Send, under the form. */
export function ContactDialogActions({
	submitting,
	onCancel,
}: ContactDialogActionsProps) {
	return (
		<Stack direction='row' justify='end' gap='sm' className='pt-1'>
			<Button type='button' variant='ghost' size='sm' onClick={onCancel}>
				{CONTACT_DIALOG_COPY.cancel}
			</Button>
			<Button type='submit' size='sm' disabled={submitting}>
				{submitting ? CONTACT_DIALOG_COPY.sending : CONTACT_DIALOG_COPY.send}
			</Button>
		</Stack>
	)
}
