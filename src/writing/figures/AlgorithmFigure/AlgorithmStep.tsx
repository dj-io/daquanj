import { CodeLine } from '@/ui/FigureCard/CodeLine'
import { Text } from '@/ui/primitives/Text'

export type AlgorithmLine = {
	number?: number
	indent?: number
	text?: string
}

type AlgorithmStepProps = {
	line: AlgorithmLine
	fallbackNumber: number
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

// `**words**` are set in bold.
export function AlgorithmStep({ line, fallbackNumber }: AlgorithmStepProps) {
	return (
		<CodeLine
			number={line.number ?? fallbackNumber}
			indent={typeof line.indent === 'number' ? line.indent : 0}
		>
			{withBold(line.text ?? '')}
		</CodeLine>
	)
}
