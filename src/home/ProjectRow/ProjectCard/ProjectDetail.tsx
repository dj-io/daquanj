import { Text } from '@/ui/primitives/Text'

type ProjectDetailProps = {
	label: string
	children: string
}

/** A labelled fact about the project: 'Role: Product Engineer'. */
export function ProjectDetail({ label, children }: ProjectDetailProps) {
	return (
		<Text as='p' size='xs'>
			<Text weight='medium'>{label}:</Text>{' '}
			<Text tone='muted'>{children}</Text>
		</Text>
	)
}
