import { figureFill } from '@/ui/figure/figureFill'
import { figureStroke } from '@/ui/figure/figureStroke'

export function FunnelBand({ outline }: { outline: string }) {
	return (
		<polygon
			points={outline}
			{...figureFill('wash')}
			{...figureStroke('line')}
			strokeLinejoin='round'
		/>
	)
}
