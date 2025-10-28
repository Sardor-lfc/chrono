"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function PrivatePage() {
  const { status, data: session } = useSession()
  const router = useRouter()

  // Checked if user has an active session, redirected to login if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  // Showed loading spinner while checking authentication
  if (status === "loading") {
    return (
      <div className="container mx-auto p-4 flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Checking authentication...</p>
        </div>
      </div>
    )
  }

  // Showed loading state while redirecting unauthenticated users
  if (status === "unauthenticated") {
    return (
      <div className="container mx-auto p-4 flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-gray-600">Redirecting to login...</p>
        </div>
      </div>
    )
  }

  // Rendered private content only for authenticated users
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl mb-8">Private Page</h1>
      <p className="mb-4">
        Welcome, {session?.user?.email}! This page is now protected and only accessible to authenticated users.
      </p>
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <p className="text-green-800 font-medium">✓ Authentication Verified</p>
        <p className="text-green-700 text-sm mt-1">Your session is active and secure.</p>
      </div>
      <div className="flex gap-2">
        <Button asChild>
          <Link href="/">Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/Settings">Settings</Link>
        </Button>
      </div>
    </div>
  )
}