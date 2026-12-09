import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import type { FigureRecord } from '@/writing/figures/model/FigureRecord'
import { asString } from '@/writing/figures/spec/asString'
import { FigureViz } from '@/writing/figures/BlogFigure/FigureViz'

type BlogFigureProps = {
	id: string
	record?: FigureRecord
	caption?: ReactNode
	priority?: boolean
}

/**
 * A figure in a post, with its caption below. Compasses carry their own
 * label; paintings and images get centered credit lines.
 */
export function BlogFigure({ id, record, caption, priority }: BlogFigureProps) {
	if (!record) throw new Error(`Unknown figure "${id}"`)

	const { kind } = record
	const text = caption ?? asString(record.spec.caption)
	const showCaption = text && kind !== 'compass'

	return (
		<Box as='figure' className={kind === 'compass' ? 'my-5' : 'my-8 space-y-3'}>
			<Box
				data-viz={kind}
				className={kind === 'painting' || kind === 'compass' ? 'overflow-visible' : undefined}
			>
				<FigureViz id={id} record={record} priority={priority} />
			</Box>
			{showCaption ? (
				<Box
					as='figcaption'
					className={cn(
						'text-sm leading-6 text-muted-foreground [&_p]:my-0',
						(kind === 'image' || kind === 'painting') && 'text-center',
					)}
				>
					{text}
				</Box>
			) : null}
		</Box>
	)
}
