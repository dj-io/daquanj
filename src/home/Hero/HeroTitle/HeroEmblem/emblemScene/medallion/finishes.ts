import type { MeshPhysicalMaterialParameters } from 'three'
import type { PixelFinish } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/PixelArt'

type MedallionFinish = PixelFinish | 'face' | 'rim'

type Finish = MeshPhysicalMaterialParameters

export const FINISHES: Record<MedallionFinish, Finish> = {
	lacquer: { roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.08 },
	enamel: { roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.04 },
	// Metal shows only what it reflects, so gold takes more of the environment
	// than the rest.
	gold: { metalness: 1, roughness: 0.28, envMapIntensity: 3 },
	felt: {
		roughness: 0.95,
		sheen: 1,
		sheenRoughness: 0.55,
		sheenColor: '#9aa8d6',
		envMapIntensity: 0.7,
	},
	vinyl: {
		roughness: 0.6,
		clearcoat: 0.2,
		clearcoatRoughness: 0.5,
		envMapIntensity: 0.7,
	},
	fuzz: {
		roughness: 1,
		sheen: 0.8,
		sheenRoughness: 0.8,
		sheenColor: '#7a6660',
	},
	// Sheen (three's Charlie model) gives velvet its glow along edges that turn
	// away from the eye.
	velvet: {
		roughness: 0.9,
		sheen: 1,
		sheenRoughness: 0.28,
		sheenColor: '#ff7a70',
		envMapIntensity: 0.45,
	},
	fur: {
		roughness: 1,
		sheen: 1,
		sheenRoughness: 0.85,
		sheenColor: '#ffffff',
		envMapIntensity: 0.9,
	},
	glass: { roughness: 0.02, clearcoat: 1, clearcoatRoughness: 0, ior: 1.6 },
	// Satin with a fine grain, so the face stays grey at any angle instead of
	// mirroring the room.
	face: {
		metalness: 0.1,
		roughness: 0.72,
		clearcoat: 0.15,
		clearcoatRoughness: 0.6,
		bumpScale: 0.5,
		envMapIntensity: 0.8,
	},
	rim: { metalness: 1, roughness: 0.18, envMapIntensity: 2.6 },
}
