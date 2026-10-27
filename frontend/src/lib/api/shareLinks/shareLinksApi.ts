import { fetchGet, fetchPost, fetchDelete } from '../fetchWithRetry'

const API_BASE = `${process.env.NEXT_PUBLIC_API_URL}/api/share-links`

export interface ShareLink {
  id: number
  clientName: string
  url: string
  createdAt: string
  lastViewedAt?: string
}

export function fetchShareLinks(): Promise<ShareLink[]> {
  return fetchGet<ShareLink[]>(API_BASE)
}

export function createShareLink(clientName: string): Promise<ShareLink> {
  return fetchPost<ShareLink>(API_BASE, { clientName })
}

export function revokeShareLink(id: number): Promise<void> {
  return fetchDelete<void>(`${API_BASE}/${id}`)
}
