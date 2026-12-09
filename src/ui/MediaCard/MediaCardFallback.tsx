import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'

/** A cover with no picture: a label in serif on a dark gradient. */
export function MediaCardFallback({ label }: { label: string }) {
	return (
		<Stack
			direction='row'
			align='end'
			className='h-full bg-gradient-to-br from-zinc-900 to-zinc-950 p-5'
		>
			<Text as='p' size='2xl' serif italic tone='inverse'>
				{label}
			</Text>
		</Stack>
	)
}
