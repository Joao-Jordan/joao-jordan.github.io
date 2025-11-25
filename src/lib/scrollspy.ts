import { useEffect, useState } from 'react'

export function useScrollSpy(ids: string[], offset = 80) {
  const [active, setActive] = useState(ids[0] || '')

  useEffect(() => {
    const handler = () => {
      let current = ids[0] || ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top - offset <= 0) current = id
      }
      setActive(current)
    }
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [ids, offset])

  return active
}

