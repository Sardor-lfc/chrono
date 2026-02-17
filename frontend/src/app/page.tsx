'use client'

import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Clock, Calendar, BarChart3, Users, ArrowRight, CheckCircle } from "lucide-react"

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Clock className="h-8 w-8 text-indigo-600" />
              <span className="text-2xl font-bold text-gray-900">Chrono</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-indigo-600 transition-colors">Features</a>
              
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-24">
          <div className="text-center">
            <div className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-indigo-100 text-indigo-800 text-xs sm:text-sm font-medium mb-6 sm:mb-8">
              <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
              Professional Time Tracking Made Simple
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Master Your
              <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent"> Time</span>
              <br />
              <span className="text-2xl sm:text-4xl md:text-6xl text-gray-700">Manage Your Projects</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-2">
              Transform your productivity with Chrono&apos;s comprehensive time tracking and project management platform.
              Track hours, manage teams, and gain insights that drive success.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link href="/register">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="px-8 py-4 text-lg font-semibold border-2 border-gray-300 hover:border-indigo-600 hover:bg-indigo-50 transition-all duration-300">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>


      </section>

      {/* Features Section */}
      <section id="features" className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Everything You Need to Succeed</h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to streamline your workflow and maximize productivity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-5 sm:p-6 md:p-8 rounded-2xl border border-indigo-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Precise Time Tracking</h3>
              <p className="text-gray-600 leading-relaxed">
                Track time with millisecond precision. Start, stop, and manage timers with ease across all your projects.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 sm:p-6 md:p-8 rounded-2xl border border-green-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-6">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Detailed Analytics</h3>
              <p className="text-gray-600 leading-relaxed">
                Gain insights with comprehensive reports, charts, and analytics to optimize your time and productivity.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 sm:p-6 md:p-8 rounded-2xl border border-purple-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Team Collaboration</h3>
              <p className="text-gray-600 leading-relaxed">
                Manage teams effectively with shared projects, time approvals, and collaborative project management tools.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 p-5 sm:p-6 md:p-8 rounded-2xl border border-orange-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-6">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Project Planning</h3>
              <p className="text-gray-600 leading-relaxed">
                Plan projects with timelines, milestones, and resource allocation to ensure successful delivery.
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-5 sm:p-6 md:p-8 rounded-2xl border border-cyan-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-cyan-600 rounded-lg flex items-center justify-center mb-6">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Task Management</h3>
              <p className="text-gray-600 leading-relaxed">
                Organize tasks with priorities, deadlines, and progress tracking to stay on top of your workload.
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-5 sm:p-6 md:p-8 rounded-2xl border border-yellow-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center mb-6">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Invoice Generation</h3>
              <p className="text-gray-600 leading-relaxed">
                Generate professional invoices automatically based on tracked time and project rates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-gradient-to-r from-indigo-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">
            Ready to Transform Your Productivity?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-indigo-100 mb-6 sm:mb-8 leading-relaxed">
            Join thousands of professionals who trust Chrono to manage their time and projects effectively.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-indigo-600 px-8 py-4 text-lg font-semibold">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Clock className="h-8 w-8 text-indigo-400" />
              <span className="text-2xl font-bold">Chrono</span>
            </div>
            <div className="flex space-x-6 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Chrono. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}