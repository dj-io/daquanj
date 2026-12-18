'use client'

import { useSyncExternalStore } from 'react'
import { heroHash } from '@/home/Hero/heroHash'

export function useHeroHash() {
	return useSyncExternalStore(heroHash.subscribe, heroHash.read, () => '')
}
