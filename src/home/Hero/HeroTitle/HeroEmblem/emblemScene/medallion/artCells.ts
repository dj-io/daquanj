import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'
import type {
	PixelArt,
	PixelInk,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/PixelArt'

export type ArtCell = { x: number; y: number; z: number; ink: PixelInk }

// The back face carries the art too, so a flip shows it mirrored.
const FACES = [COIN_GRID.face, -COIN_GRID.face]

// Front face first; art pixels from the centre, y up.
export function artCells({ rows, palette }: PixelArt): ArtCell[] {
	const { center } = COIN_GRID
	return FACES.flatMap((z) =>
		rows.flatMap((row, rowIndex) =>
			[...row].flatMap((key, column) => {
				const ink = palette[key]
				return ink ? [{ x: column - center, y: center - rowIndex, z, ink }] : []
			}),
		),
	)
}
