import type { ComponentType } from 'react'
import { ABlankCanvas } from '@/writing/Notes/ABlankCanvas/ABlankCanvas'
import { ProductsPeopleLove } from '@/writing/Notes/ProductsPeopleLove/ProductsPeopleLove'

export const WRITING_PAGES: Readonly<Record<string, ComponentType>> = {
	'a-blank-canvas': ABlankCanvas,
	'products-people-love': ProductsPeopleLove,
}
