import { CodeLines } from '@/ui/FigureCard/CodeLines'
import { FigureCard } from '@/ui/FigureCard/FigureCard'
import { FigureCardHeader } from '@/ui/FigureCard/FigureCardHeader'
import { FigureCardNote } from '@/ui/FigureCard/FigureCardNote'
import { FigureCardSection } from '@/ui/FigureCard/FigureCardSection'
import { Text } from '@/ui/primitives/Text'
import { asString } from '@/writing/figures/spec/asString'
import { asStringArray } from '@/writing/figures/spec/asStringArray'
import {
	AlgorithmStep,
	type AlgorithmLine,
} from '@/writing/figures/AlgorithmFigure/AlgorithmStep'

/** Numbered pseudocode, with its inputs above and a note below. */
export function AlgorithmFigure({ spec }: { spec: Record<string, unknown> }) {
	const title = asString(spec.title)
	const note = asString(spec.note)
	const input = asStringArray(spec.input)
	const lines = Array.isArray(spec.lines) ? (spec.lines as AlgorithmLine[]) : []

	return (
		<FigureCard>
			{title ? <FigureCardHeader title={title} size='sm' /> : null}
			{input.length > 0 ? (
				<FigureCardSection variant='meta'>
					<Text tone='default' weight='medium'>
						Input:{' '}
					</Text>
					{input.join(', ')}
				</FigureCardSection>
			) : null}
			<FigureCardSection variant='body'>
				<CodeLines>
					{lines.map((line, index) => (
						<AlgorithmStep
							key={`${line.number ?? index}-${line.text ?? index}`}
							line={line}
							fallbackNumber={index + 1}
						/>
					))}
				</CodeLines>
			</FigureCardSection>
			{note ? (
				<FigureCardNote>{note}</FigureCardNote>

			) : null}
		</FigureCard>
	)
}
