'use client'

import { useEffect, useState } from 'react'
import { useInView } from '@/ui/figure/useInView'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'

const MS_PER_STEP = 2800

type Playback = 'onceInView' | 'playing' | 'paused'

export function useFigureSteps(count: number) {
	const [stage, stageRef] = useState<HTMLDivElement | null>(null)
	const inView = useInView(stage)
	const reduceMotion = usePrefersReducedMotion()
	const [step, setStep] = useState(0)
	const [playback, setPlayback] = useState<Playback>('onceInView')
	const playing =
		playback === 'playing' ||
		(playback === 'onceInView' && inView && !reduceMotion)

	useEffect(() => {
		if (!playing) return
		const timer = window.setInterval(
			() => setStep((current) => (current + 1) % count),
			MS_PER_STEP,
		)
		return () => window.clearInterval(timer)
	}, [playing, count])

	return {
		stageRef,
		step,
		count,
		playing,
		back: () => {
			setPlayback('paused')
			setStep((current) => (current - 1 + count) % count)
		},
		next: () => {
			setPlayback('paused')
			setStep((current) => (current + 1) % count)
		},
		togglePlaying: () => setPlayback(playing ? 'paused' : 'playing'),
	}
}
