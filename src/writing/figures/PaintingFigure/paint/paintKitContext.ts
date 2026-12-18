import { createContext } from 'react'
import type { PaintKit } from '@/writing/figures/PaintingFigure/PaintKit'

export const paintKitContext = createContext<PaintKit | undefined>(undefined)
