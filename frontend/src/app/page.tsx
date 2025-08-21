'use client'

import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function HomePage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    const verifyAndRedirect = async () => {
      if (status !== "authenticated") return

      try {
        const headers: HeadersInit = {}
        const accessToken = (session as any)?.accessToken as string | undefined
        if (accessToken) headers["Authorization"] = `Bearer ${accessToken}`

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/profile`, { headers })
        if (response.ok) {
          router.push('/Home')
        } else {
          await signOut({ callbackUrl: '/login' })
        }
      } catch (_) {
        await signOut({ callbackUrl: '/login' })
      }
    }

    verifyAndRedirect()
  }, [status, session, router])

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  if (session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Redirecting to dashboard...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Welcome to Chrono</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-center text-gray-600">
            Your professional time tracking and project management dashboard.
          </p>
          <p className="text-center text-sm text-gray-500">
            Please login or register to access your dashboard.
          </p>
          <div className="flex gap-4">
            <Link href="/login" className="flex-1">
              <Button className="w-full">Login</Button>
            </Link>
            <Link href="/register" className="flex-1">
              <Button variant="outline" className="w-full">Register</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}