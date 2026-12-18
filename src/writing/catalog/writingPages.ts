import type { ComponentType } from 'react'
import { ABlankCanvas } from '@/writing/Notes/ABlankCanvas/ABlankCanvas'

export const WRITING_PAGES: Readonly<Record<string, ComponentType>> = {
	'a-blank-canvas': ABlankCanvas,
}
