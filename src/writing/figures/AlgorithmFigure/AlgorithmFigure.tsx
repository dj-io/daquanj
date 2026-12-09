import { CardContent, CardFooter } from '@/ui/shadcn/card'
import { FigureCard } from '@/writing/figures/FigureCard/FigureCard'
import { FigureCardHeader } from '@/writing/figures/FigureCard/FigureCardHeader'
import { Box } from '@/ui/primitives/Box'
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
				<CardContent className='border-b py-3 text-[13px] leading-6 text-muted-foreground'>
					<Text tone='default' weight='medium'>
						Input:{' '}
					</Text>
					{input.join(', ')}
				</CardContent>
			) : null}
			<CardContent className='py-4'>
				<Box as='ol' className='space-y-1.5 font-mono text-[13px] leading-6'>
					{lines.map((line, index) => (
						<AlgorithmStep
							key={`${line.number ?? index}-${line.text ?? index}`}
							line={line}
							fallbackNumber={index + 1}
						/>
					))}
				</Box>
			</CardContent>
			{note ? (
				<CardFooter className='border-t py-3 text-sm leading-6 text-muted-foreground'>
					{note}
				</CardFooter>
			) : null}
		</FigureCard>
	)
}
