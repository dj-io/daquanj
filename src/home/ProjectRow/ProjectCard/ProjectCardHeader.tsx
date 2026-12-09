import { Box } from '@/ui/primitives/Box'
import { Text } from '@/ui/primitives/Text'

type ProjectCardHeaderProps = {
	name: string
	about: string
}

/** The project's name, and one line on what it is. */
export function ProjectCardHeader({ name, about }: ProjectCardHeaderProps) {
	return (
		<Box className='min-w-0'>
			<Text as='p' size='sm' weight='semibold' truncate>
				{name}
			</Text>
			<Text as='p' size='xs' tone='muted'>
				{about}
			</Text>
		</Box>
	)
}
