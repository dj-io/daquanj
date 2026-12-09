import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'

/** A line of an algorithm: its number, indent and text. */
export type AlgorithmLine = {
	number?: number
	indent?: number
	text?: string
}

// Each indent level, in pixels.
const INDENT_PX = 16

type AlgorithmStepProps = {
	line: AlgorithmLine
	fallbackNumber: number
}

/** One numbered line of pseudocode; `**words**` are set in bold. */
export function AlgorithmStep({ line, fallbackNumber }: AlgorithmStepProps) {
	const indent = typeof line.indent === 'number' ? line.indent : 0

	return (
		<Stack
			as='li'
			direction='row'
			className='gap-3'
			style={{ paddingLeft: indent * INDENT_PX }}
		>
			<Text tone='muted' className='w-6 shrink-0 text-right'>
				{line.number ?? fallbackNumber}
			</Text>
			<Text className='text-foreground/90'>{withBold(line.text ?? '')}</Text>
		</Stack>
	)
}

function withBold(text: string) {
	return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
		part.startsWith('**') && part.endsWith('**') ? (
			<Text key={index} as='strong' tone='default' weight='semibold'>
				{part.slice(2, -2)}
			</Text>
		) : (
			part
		),
	)
}
