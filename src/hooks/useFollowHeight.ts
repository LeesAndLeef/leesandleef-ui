import { type RefObject, useEffect } from 'react'

export function useFollowHeight(outer: RefObject<HTMLElement | null>, inner: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const box = outer.current
    const content = inner.current
    if (!box || !content) return
    const observer = new ResizeObserver(() => {
      box.style.height = `${content.offsetHeight}px`
    })
    observer.observe(content)
    return () => {
      observer.disconnect()
      box.style.height = ''
    }
  }, [outer, inner])
}
