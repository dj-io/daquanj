import { Box } from '@/ui/primitives/Box'
import type { BlogCoverFigure } from '@/writing/figures/cover/BlogCoverFigure'
import { PaintingFigure } from '@/writing/figures/PaintingFigure/PaintingFigure'

/** A post's painting, cropped to fill its card and scaled up on hover. */
export function PaintingCover({ cover }: { cover: BlogCoverFigure }) {
	return (
		<Box
			className='absolute inset-0 overflow-hidden bg-[#090909] transition-transform duration-500 group-hover:scale-[1.03]'
			aria-hidden
		>
			<Box className='absolute left-1/2 top-[48%] w-[118%] -translate-x-1/2 -translate-y-1/2'>
				<PaintingFigure id={`${cover.id}-card`} spec={cover.spec} />
			</Box>
		</Box>
	)
}
