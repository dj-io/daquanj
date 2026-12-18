import { Text } from '@/ui/primitives/Text'

export function SwatchLabel({ children }: { children: string }) {
	return (
		<Text size='sm' tone='grit' weight='semibold' tight>
			{children}
		</Text>
	)
}
