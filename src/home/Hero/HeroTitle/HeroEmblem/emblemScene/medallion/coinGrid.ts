// The avatar JPG is 1884px square, drawn in 72px pixels on a grid that starts
// 36px in from its edge.
const IMAGE_PX = 1884
const PIXEL_PX = 72
const GRID_INSET_PX = 36
// The disc is one pixel deep; each struck pixel is centred on its face, half
// sunk and half standing proud.
const THICKNESS = 1

// Matches the JPG's circle crop, so `radius` and `center` place the art exactly
// as the image does. Units are art pixels.
export const COIN_GRID = {
	radius: IMAGE_PX / 2 / PIXEL_PX,
	center: (IMAGE_PX / 2 - GRID_INSET_PX) / PIXEL_PX - 0.5,
	ground: '#aaaaaa',
	thickness: THICKNESS,
	// Each face's distance from the disc's middle.
	face: THICKNESS / 2,
	// A struck pixel's front, measured from the disc's middle.
	front: THICKNESS / 2 + 0.5,
}
