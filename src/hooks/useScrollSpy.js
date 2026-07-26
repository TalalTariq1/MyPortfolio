import { useState, useEffect, useRef } from 'react'

/**
 * useScrollSpy
 * Returns the id of the section currently most visible in the viewport.
 * @param {string[]} sectionIds - Array of section element IDs to observe
 * @param {number} offset - Offset in pixels from the top (for fixed navbar)
 */
export function useScrollSpy(sectionIds, offset = 80) {
  const [activeId, setActiveId] = useState(sectionIds[0] || '')
  const observer = useRef(null)

  useEffect(() => {
    if (observer.current) observer.current.disconnect()

    observer.current = new IntersectionObserver(
      (entries) => {
        // Find the entry that is most visible
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: `-${offset}px 0px -40% 0px`,
        threshold: [0, 0.25, 0.5, 0.75, 1.0],
      }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.current.observe(el)
    })

    return () => {
      if (observer.current) observer.current.disconnect()
    }
  }, [sectionIds, offset])

  return activeId
}
