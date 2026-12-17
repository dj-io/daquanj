// The avatar JPG is 1884px square, drawn in 72px pixels on a grid that
// starts 36px in from its edge.
const IMAGE_PX = 1884
const PIXEL_PX = 72
const GRID_INSET_PX = 36
// The disc is a pixel deep; each pixel struck on it is centred on its
// face, half sunk in and half standing proud.
const THICKNESS = 1

/**
 * The coin the art is struck on, in pixels of the art: it's the JPG's
 * circle crop, so `radius` and `center` place the art's grid inside it
 * exactly as the image does. `ground` is the grey of its face, where no
 * pixel is struck; `thickness` how deep the disc is, a face each side.
 */
export const COIN_GRID = {
	radius: IMAGE_PX / 2 / PIXEL_PX,
	/** Where the coin's centre falls on the art's grid. */
	center: (IMAGE_PX / 2 - GRID_INSET_PX) / PIXEL_PX - 0.5,
	ground: '#aaaaaa',
	thickness: THICKNESS,
	/** How far each face stands out from the disc's middle. */
	face: THICKNESS / 2,
	/** How far a struck pixel's front stands out from the disc's middle. */
	front: THICKNESS / 2 + 0.5,
}
