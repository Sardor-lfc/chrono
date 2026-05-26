import { useEffect } from 'react'

type SaveStatus = { type: 'success' | 'error'; message: string } | null

// debounced auto-save for a single settings section
// shows a short-lived success/error banner via setSaveStatus
export function useAutoSaveSetting<T>(
  value: T,
  enabled: boolean,
  save: (value: T) => Promise<void>,
  label: string,
  setSaveStatus: (status: SaveStatus) => void
) {
  useEffect(() => {
    if (!enabled) return

    const run = async () => {
      try {
        await save(value)
        setSaveStatus({ type: 'success', message: `${label} saved` })
      } catch {
        setSaveStatus({ type: 'error', message: `Failed to save ${label.toLowerCase()}` })
      }
      setTimeout(() => setSaveStatus(null), 3000)
    }

    const timeoutId = setTimeout(run, 500)
    return () => clearTimeout(timeoutId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, enabled])
}
