import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'
import { TextButton } from '@/ui/primitives/TextButton'
import { CONTACT_DIALOG_COPY } from '@/site/Header/ContactDialog/contactDialogCopy'

/** The dialog's title and its close button. */
export function ContactDialogHeader({ onClose }: { onClose: () => void }) {
	return (
		<Stack direction='row' align='center' justify='between' className='mb-4'>
			<Text as='h2' size='sm' weight='semibold' tight>
				{CONTACT_DIALOG_COPY.title}
			</Text>
			<TextButton onClick={onClose}>{CONTACT_DIALOG_COPY.close}</TextButton>
		</Stack>
	)
}
