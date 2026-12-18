const IMAGE_PX = 1884
const PIXEL_PX = 72
const GRID_INSET_PX = 36
const THICKNESS = 1

export const COIN_GRID = {
	radius: IMAGE_PX / 2 / PIXEL_PX,
	center: (IMAGE_PX / 2 - GRID_INSET_PX) / PIXEL_PX - 0.5,
	ground: '#aaaaaa',
	thickness: THICKNESS,
	face: THICKNESS / 2,
	front: THICKNESS / 2 + 0.5,
}
