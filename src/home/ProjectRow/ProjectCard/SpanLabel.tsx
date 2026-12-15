import { DotSeparator } from '@/ui/primitives/DotSeparator'
import { Text } from '@/ui/primitives/Text'
import type { ResolvedSpan } from '@/home/ProjectRow/projectDates/resolveSpan'

/** 'Sep 2025 – Present · 1 yr 3 mo', with Present emphasized. */
export function SpanLabel({ span }: { span: ResolvedSpan }) {
	return (
		<>
			{span.label}
			{span.ongoing && (
				<>
					{' – '}
					<Text tone='default' weight='medium'>
						Present
					</Text>
				</>
			)}
			<DotSeparator />

			<Text mono>{span.duration}</Text>
		</>
	)
}
