import {
	NeutralToneMapping,
	PCFShadowMap,
	PerspectiveCamera,
	Vector2,
	WebGLRenderer,
	type Object3D,
	type Scene,
} from 'three'
import type { ViewSize } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import { aimCamera } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/camera/aimCamera'
import { pageBox } from '@/home/Hero/HeroTitle/HeroEmblem/pageBox'

// Past 2x, extra pixels cost fill rate nobody can see.
const MOST_PIXEL_RATIO = 2

// The camera looks through wherever the canvas currently is, so moving or
// resizing the canvas never moves anything in the scene. Throws when WebGL is
// unavailable.
export class PageRenderer {
	readonly renderer: WebGLRenderer
	private readonly canvas: HTMLCanvasElement
	private readonly camera = new PerspectiveCamera()
	private readonly size = new Vector2()

	constructor(canvas: HTMLCanvasElement) {
		this.canvas = canvas
		const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, MOST_PIXEL_RATIO))
		renderer.toneMapping = NeutralToneMapping
		renderer.shadowMap.enabled = true
		renderer.shadowMap.type = PCFShadowMap
		this.renderer = renderer
	}

	render(scene: Scene, focus: Object3D, viewport: ViewSize) {
		const frame = pageBox(this.canvas)
		this.renderer.getSize(this.size)
		if (this.size.x !== frame.width || this.size.y !== frame.height) {
			this.renderer.setSize(frame.width, frame.height, false)
		}
		const { x, y } = focus.position
		aimCamera(this.camera, frame, viewport, x, y)
		this.renderer.render(scene, this.camera)
	}

	// Compiles every shader up front so no frame stalls on one.
	compile(scene: Scene) {
		return this.renderer.compileAsync(scene, this.camera)
	}

	dispose() {
		this.renderer.dispose()
	}
}
