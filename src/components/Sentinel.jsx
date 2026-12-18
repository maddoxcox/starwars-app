import { useEffect, useRef } from 'react'

export default function Sentinel({ onIntersect }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) onIntersect() },
      { rootMargin: '200px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [onIntersect])

  return <div ref={ref} className="h-1" />
}
