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

/**
 * Draws the scene on `canvas` as a window onto the page it's laid out
 * on: the camera looks through wherever the canvas is now, so moving or
 * resizing it moves nothing in the scene. Throws when the browser has
 * no WebGL.
 */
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

	/**
	 * Draws `scene` through the canvas, the eye straight in front of
	 * `focus`, as far off as `viewport` sets.
	 */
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

	/** Compiles every shader `scene` needs, so no frame stalls on one. */
	compile(scene: Scene) {
		return this.renderer.compileAsync(scene, this.camera)
	}

	dispose() {
		this.renderer.dispose()
	}
}
