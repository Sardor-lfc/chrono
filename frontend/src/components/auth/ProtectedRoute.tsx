"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useRef } from "react"

interface ProtectedRouteProps {
  children: React.ReactNode
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { status } = useSession()
  const router = useRouter()
  const wasAuthenticated = useRef(false)

  if (status === "authenticated") {
    wasAuthenticated.current = true
  }

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  // if user was already authenticated in this session, skip the loading screen
  // this prevents the "Checking authentication..." flash when navigating between pages
  if (status === "loading") {
    if (wasAuthenticated.current) {
      return <>{children}</>
    }
    return null
  }

  if (status === "unauthenticated") {
    return null
  }

  return <>{children}</>
}
