import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'

/** The fallback cover: the topic's name on a dark gradient. */
export function TopicCover({ label }: { label: string }) {
	return (
		<Stack
			direction='row'
			align='end'
			className='h-full bg-gradient-to-br from-zinc-900 to-zinc-950 p-5'
		>
			<Text as='p' size='2xl' serif italic className='text-white/80'>
				{label}
			</Text>
		</Stack>
	)
}
