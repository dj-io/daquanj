import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'
import { TextButton } from '@/ui/primitives/TextButton'
import { CONTACT_COPY } from '@/site/Header/Contact/contactCopy'

/** The dialog's title and its close button. */
export function ContactDialogHeader({ onClose }: { onClose: () => void }) {
	return (
		<Stack direction='row' align='center' justify='between' className='mb-4'>
			<Text as='h2' size='sm' weight='semibold' tight>
				{CONTACT_COPY.title}
			</Text>
			<TextButton onClick={onClose}>{CONTACT_COPY.close}</TextButton>
		</Stack>
	)
}
