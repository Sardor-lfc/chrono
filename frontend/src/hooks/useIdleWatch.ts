import { useEffect, useRef } from 'react'

const ACTIVITY_EVENTS = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'wheel'] as const

export function useIdleWatch(enabled: boolean, minutes: number, onReturn: (idleSince: Date) => void) {
  const lastActive = useRef(Date.now())
  const onReturnRef = useRef(onReturn)
  onReturnRef.current = onReturn

  useEffect(() => {
    if (!enabled || minutes <= 0) return
    const limit = minutes * 60_000
    lastActive.current = Date.now()

    const reset = () => {
      lastActive.current = Date.now()
    }

    const onActivity = () => {
      const now = Date.now()
      if (document.hasFocus() && now - lastActive.current >= limit) {
        onReturnRef.current(new Date(lastActive.current))
      }
      lastActive.current = now
    }

    const onVisibility = () => {
      if (document.visibilityState === 'visible') reset()
    }

    ACTIVITY_EVENTS.forEach(name => window.addEventListener(name, onActivity, { passive: true }))
    window.addEventListener('focus', reset)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      ACTIVITY_EVENTS.forEach(name => window.removeEventListener(name, onActivity))
      window.removeEventListener('focus', reset)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [enabled, minutes])
}
