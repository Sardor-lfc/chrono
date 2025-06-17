import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function PrivatePage() {
  // TODO: Implement authentication check when new auth system is ready
  
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl mb-8">Private Page</h1>
      <p className="mb-4">This is a private page that will require authentication once the new system is implemented.</p>
      <div className="flex gap-2">
        <Button asChild>
          <Link href="/">Home</Link>
        </Button>
      </div>
    </div>
  )
}