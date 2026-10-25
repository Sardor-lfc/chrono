'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Link2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createShareLink } from '@/lib/api/shareLinks/shareLinksApi'

export default function ShareLinkButton({ clientName }: { clientName: string }) {
  const [busy, setBusy] = useState(false)

  const handleClick = async () => {
    setBusy(true)
    try {
      const link = await createShareLink(clientName)
      await navigator.clipboard.writeText(link.url)
      toast.success('Client portal link copied', { description: link.url })
    } catch {
      toast.error('Could not create the link')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleClick}
      disabled={busy || !clientName}
      className="text-purple-600 hover:text-purple-800 hover:bg-purple-50 h-8 w-8 sm:h-9 sm:w-9 p-0"
      title="Copy a private portal link for this client"
    >
      <Link2 className="h-4 w-4" />
    </Button>
  )
}
