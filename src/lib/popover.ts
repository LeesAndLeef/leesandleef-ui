import type { PopoverPlacement } from './types'

export function popoverPlacement(anchor: DOMRect, height: number, viewportHeight: number): PopoverPlacement {
  const below = viewportHeight - anchor.bottom
  return below < height && anchor.top > below ? 'above' : 'below'
}
