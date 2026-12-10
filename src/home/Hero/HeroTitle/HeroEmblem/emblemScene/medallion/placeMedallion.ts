import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/buildMedallion'
import { PUNK_PIXELS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/punkPixels'

/** The medallion's centre and diameter on the viewport, in CSS pixels. */
export type Placement = { x: number; y: number; diameter: number }

export function placeMedallion(
	{ group }: Medallion,
	{ x, y, diameter }: Placement,
) {
	group.position.set(x, -y, 0)
	group.scale.setScalar(diameter / (2 * PUNK_PIXELS.radius))
}
