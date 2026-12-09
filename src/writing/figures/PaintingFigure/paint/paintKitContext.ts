import { createContext } from 'react'
import type { PaintKit } from '@/writing/figures/PaintingFigure/PaintKit'

/** The enclosing painting's kit, for its layers and paint primitives. */
export const paintKitContext = createContext<PaintKit | undefined>(undefined)
