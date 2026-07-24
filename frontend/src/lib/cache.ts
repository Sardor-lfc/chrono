// tiny in-memory cache so navigating back to a page dont refetch from scratch.
// data lives for the tab session (cleared on full reload). each entry has a ttl
// after which we treat it as stale and refetch, but we still return the stale
// value first so the ui can render instantly while we revalidate in background.

interface Entry<T> {
  data: T
  savedAt: number
}

const store = new Map<string, Entry<unknown>>()

const DEFAULT_TTL = 60_000 // 1 min feels right for this app, most data isnt super hot

// returns cached value if we have one, even if its stale (caller decides what to do)
export function cacheGet<T>(key: string): T | undefined {
  const hit = store.get(key)
  return hit ? (hit.data as T) : undefined
}

// true when the cached entry is older than the ttl and should be refreshed
export function cacheIsStale(key: string, ttl = DEFAULT_TTL): boolean {
  const hit = store.get(key)
  if (!hit) return true
  return Date.now() - hit.savedAt > ttl
}

export function cacheSet<T>(key: string, data: T): void {
  store.set(key, { data, savedAt: Date.now() })
}

// drop a key so the next read misses. used after mutations when we want fresh data
export function cacheInvalidate(key: string): void {
  store.delete(key)
}

export function cacheClear(): void {
  store.clear()
}
