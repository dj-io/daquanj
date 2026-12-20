export type WaterlineLayer = 'product' | 'engine'

type WaterlineStop = { label: string; layer: WaterlineLayer; x: number; caption: string }

export const EMAIL_WATERLINE_STOPS: {
	label: string
	layers: Record<WaterlineLayer, string>
	stops: WaterlineStop[]
} = {
	label:
		'One email sent with Resend. Above the waterline, the product: a React ' +
		'email, the SDK and the dashboard. Below it, the engine: compiling to ' +
		'HTML, spam checks, delivery and events.',
	layers: { product: 'Product', engine: 'Engine' },
	stops: [
		{
			label: 'React email',
			layer: 'product',
			x: 85,
			caption: 'You build the email in React.',
		},
		{
			label: 'SDK send()',
			layer: 'product',
			x: 215,
			caption: 'You send it with one call to the SDK.',
		},
		{
			label: 'React → HTML',
			layer: 'engine',
			x: 215,
			caption: 'Below the waterline, a transpiler turns the React into HTML.',
		},
		{
			label: 'Spam checks',
			layer: 'engine',
			x: 328,
			caption: 'It’s checked so it doesn’t land in spam.',
		},
		{
			label: 'Delivery',
			layer: 'engine',
			x: 441,
			caption: 'It’s delivered.',
		},
		{
			label: 'Events',
			layer: 'engine',
			x: 555,
			caption: 'Opens and clicks are captured as events.',
		},
		{
			label: 'Dashboard',
			layer: 'product',
			x: 555,
			caption: 'They surface in your dashboard. No one saw the engine.',
		},
	],
}
