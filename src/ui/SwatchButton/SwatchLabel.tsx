import { Text } from '@/ui/primitives/Text'

/** A swatch action's words: bold, uppercase, in the brand ink. */
export function SwatchLabel({ children }: { children: string }) {
	return (
		<Text size='sm' tone='grit' weight='semibold' tight>
			{children}
		</Text>
	)
}
