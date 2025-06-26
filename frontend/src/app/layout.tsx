'use client'

import { Inter } from 'next/font/google';
import "./globals.css";
import Header from "@/components/Header"
import Link from "next/link"
import { 
  Home, 
  Clock,
  FolderKanban,
  Mail, 
  UserSquare2,
  Command,
  Settings,
  Users,
  BarChart3,
  Eye,
  Trophy,
  Palette,
  Brain,
  Mic,
  User,
  Bot,
  Layout,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { SessionProvider } from "next-auth/react"

const inter = Inter({ subsets: ['latin'] });

const mainSidebarItems = [
  { icon: Home, label: "Home", href: "/Home" },
  { icon: Layout, label: "Dashboard", href: "/Dashboard" },
  { icon: FolderKanban, label: "Projects", href: "/Projects" },
  { icon: Mail, label: "Tasks", href: "/Tasks" },
  { icon: UserSquare2, label: "Clients", href: "/Clients" },
  { icon: Users, label: "Team", href: "/TeamDashboard" },
  { icon: BarChart3, label: "Analytics", href: "/AdvancedAnalytics" },
  { icon: Brain, label: "AI Insights", href: "/AIInsights" },
  { icon: Mic, label: "Voice Entry", href: "/VoiceTimeEntry" },
]

const bottomSidebarItems = [
  { icon: Eye, label: "Client Portal", href: "/ClientPortal" },
  { icon: Trophy, label: "Gamification", href: "/Gamification" },
  { icon: Palette, label: "Personalization", href: "/Personalization" },
  { icon: User, label: "Personal Dashboard", href: "/PersonalizedDashboard" },
  { icon: Bot, label: "Smart Automation", href: "/SmartAutomation" },
  { icon: Settings, label: "Setting", href: "/Setting" },
]

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <title>Chrono - Time Tracking Dashboard</title>
        <meta name="description" content="Professional time tracking and project management dashboard" />
      </head>
      <body className={inter.className}>
        <SessionProvider>
          <div className="min-h-screen bg-gray-50">
            <Header />

            <div className="flex">
              {/* Sidebar - Icon-only version with proper spacing - Visible on 13" laptops */}
              <aside className="hidden sm:flex flex-col fixed left-0 top-16 gap-2 p-3 border-r bg-white h-[calc(100vh-4rem)] w-[60px] transition-none z-10">
                <TooltipProvider>
                  <div className="flex flex-col h-full">
                    <div className="flex flex-col gap-2">
                      {mainSidebarItems.map((item) => (
                        <Tooltip key={item.href}>
                          <TooltipTrigger asChild>
                            <Link
                              href={item.href}
                              className={cn(
                                "flex items-center justify-center rounded-lg p-2 text-gray-500 transition-colors hover:text-gray-900 hover:bg-gray-100 w-full h-10",
                                "group"
                              )}
                            >
                              <item.icon className="h-5 w-5 flex-shrink-0" />
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent side="right" className="ml-2">
                            {item.label}
                          </TooltipContent>
                        </Tooltip>
                      ))}
                      
                      {/* Bottom items without gap */}
                      {bottomSidebarItems.map((item) => (
                        <Tooltip key={item.href}>
                          <TooltipTrigger asChild>
                            <Link
                              href={item.href}
                              className={cn(
                                "flex items-center justify-center rounded-lg p-2 text-gray-500 transition-colors hover:text-gray-900 hover:bg-gray-100 w-full h-10",
                                "group"
                              )}
                            >
                              <item.icon className="h-5 w-5 flex-shrink-0" />
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent side="right" className="ml-2">
                            {item.label}
                          </TooltipContent>
                        </Tooltip>
                      ))}
                    </div>
                  </div>
                </TooltipProvider>
              </aside>

              {/* Main Content - Responsive margin for different screen sizes */}
              <main className="flex-1 p-6 sm:ml-[60px] ml-0">
                {children}
              </main>
            </div>
          </div>
        </SessionProvider>
      </body>
    </html>
  )
}
