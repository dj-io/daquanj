import type { MeshPhysicalMaterialParameters } from 'three'
import type { PixelFinish } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/PixelArt'

/** What the medallion itself is cast in, besides the pixels' finishes. */
type MedallionFinish = PixelFinish | 'face' | 'rim'

/**
 * How each material takes the studio's light: settings for three's
 * physical material. The colour comes from the art, so a finish is only
 * how the surface behaves, the way a real one would.
 */
type Finish = MeshPhysicalMaterialParameters

export const FINISHES: Record<MedallionFinish, Finish> = {
	/** Black lacquered plastic: a hard, clear top coat over a satin base. */
	lacquer: { roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.08 },
	/** Kiln-fired enamel: glassy and bright. */
	enamel: { roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.04 },
	/**
	 * Polished gold: all reflection, coloured by the metal. Metal shows
	 * only what it reflects, so it takes more of the room than the rest.
	 */
	gold: { metalness: 1, roughness: 0.28, envMapIntensity: 3 },
	/** The cap's wool felt: dull, with a soft sheen grazing its fibres. */
	felt: {
		roughness: 0.95,
		sheen: 1,
		sheenRoughness: 0.55,
		sheenColor: '#9aa8d6',
		envMapIntensity: 0.7,
	},
	/** Soft-touch vinyl, as a designer toy's skin. */
	vinyl: {
		roughness: 0.6,
		clearcoat: 0.2,
		clearcoatRoughness: 0.5,
		envMapIntensity: 0.7,
	},
	/** Flocked hair: no shine, a velvet halo at its edges. */
	fuzz: {
		roughness: 1,
		sheen: 0.8,
		sheenRoughness: 0.8,
		sheenColor: '#7a6660',
	},
	/**
	 * A Santa hat's velvet: a deep, matte red where you look into its
	 * pile, which catches the light and glows warm along every edge it
	 * turns away from you (sheen, the Charlie model made for velvet).
	 */
	velvet: {
		roughness: 0.9,
		sheen: 1,
		sheenRoughness: 0.28,
		sheenColor: '#ff7a70',
		envMapIntensity: 0.45,
	},
	/**
	 * Its trim and pom-pom: white fur, no shine, its fibres scattering
	 * light so it stays bright and soft right to its edges.
	 */
	fur: {
		roughness: 1,
		sheen: 1,
		sheenRoughness: 0.85,
		sheenColor: '#ffffff',
		envMapIntensity: 0.9,
	},
	/** Glass eyes: wet and black, so they catch the light like a pupil. */
	glass: { roughness: 0.02, clearcoat: 1, clearcoatRoughness: 0, ior: 1.6 },
	/**
	 * The medal's face: the art's grey, powder-coated over metal. Satin,
	 * with a fine grain, so it stays grey at any angle rather than
	 * mirroring the room.
	 */
	face: {
		metalness: 0.1,
		roughness: 0.72,
		clearcoat: 0.15,
		clearcoatRoughness: 0.6,
		bumpScale: 0.5,
		envMapIntensity: 0.8,
	},
	/** Its edge and lip: polished gold, struck sharp. */
	rim: { metalness: 1, roughness: 0.18, envMapIntensity: 2.6 },
}
