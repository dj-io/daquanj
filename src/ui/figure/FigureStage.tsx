'use client'

import { MotionConfig } from 'motion/react'
import type { ReactNode, Ref } from 'react'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { Stack } from '@/ui/primitives/Stack'

const EASED_SECONDS = 0.7

type FigureStageProps = { children: ReactNode; ref?: Ref<HTMLDivElement> }

export function FigureStage({ children, ref }: FigureStageProps) {
	const reduceMotion = usePrefersReducedMotion()
	const duration = reduceMotion ? 0 : EASED_SECONDS
	return (
		<MotionConfig transition={{ duration, ease: 'easeInOut' }}>
			<Stack ref={ref} gap='lg' className='py-4'>
				{children}
			</Stack>
		</MotionConfig>
	)
}
