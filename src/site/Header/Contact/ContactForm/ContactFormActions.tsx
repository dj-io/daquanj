import { Button } from '@/ui/shadcn/button'
import { Stack } from '@/ui/primitives/Stack'
import { CONTACT_COPY } from '@/site/Header/Contact/contactCopy'

type ContactFormActionsProps = {
	submitting: boolean
	onCancel: () => void
}

/** Cancel and Send, under the form. */
export function ContactFormActions({
	submitting,
	onCancel,
}: ContactFormActionsProps) {
	return (
		<Stack direction='row' justify='end' gap='sm' className='mt-4'>

			<Button type='button' variant='ghost' size='sm' onClick={onCancel}>
				{CONTACT_COPY.cancel}
			</Button>
			<Button type='submit' size='sm' disabled={submitting}>
				{submitting ? CONTACT_COPY.sending : CONTACT_COPY.send}
			</Button>
		</Stack>
	)
}
