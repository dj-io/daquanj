import { Text } from '@/ui/primitives/Text'

/** A faint middle dot between two items on a line. */
export function DotSeparator() {
	return (
		<Text tone='faint' className='px-1' aria-hidden>
			·
		</Text>
	)
}
