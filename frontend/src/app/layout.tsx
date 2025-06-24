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
  { icon: Clock, label: "Time", href: "/Time" },
  { icon: FolderKanban, label: "Projects", href: "/Projects" },
  { icon: Mail, label: "Tasks", href: "/Tasks" },
  { icon: UserSquare2, label: "Clients", href: "/Clients" },
]

const bottomSidebarItems = [
  { icon: Command, label: "Command", href: "/Command" },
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
              {/* Sidebar - Updated version */}
              <aside className="hidden md:flex flex-col fixed left-0 top-16 gap-4 p-4 border-r bg-white h-[calc(100vh-4rem)] w-[68px] transition-none">
                <TooltipProvider>
                  <div className="flex flex-col h-full">
                    <div className="flex flex-col gap-4">
                      {mainSidebarItems.map((item) => (
                        <Tooltip key={item.href}>
                          <TooltipTrigger asChild>
                            <Link
                              href={item.href}
                              className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 transition-colors hover:text-gray-900 hover:bg-gray-100",
                                "overflow-hidden whitespace-nowrap"
                              )}
                            >
                              <item.icon className="h-5 w-5 flex-shrink-0" />
                              <span>{item.label}</span>
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent side="right">
                            {item.label}
                          </TooltipContent>
                        </Tooltip>
                      ))}
                    </div>
                    
                    <div className="mt-auto flex flex-col gap-4">
                      {bottomSidebarItems.map((item) => (
                        <Tooltip key={item.href}>
                          <TooltipTrigger asChild>
                            <Link
                              href={item.href}
                              className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 transition-colors hover:text-gray-900 hover:bg-gray-100",
                                "overflow-hidden whitespace-nowrap"
                              )}
                            >
                              <item.icon className="h-5 w-5 flex-shrink-0" />
                              <span>{item.label}</span>
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent side="right">
                            {item.label}
                          </TooltipContent>
                        </Tooltip>
                      ))}
                      
                      {/* TODO: Add logout functionality when new auth is implemented */}
                    </div>
                  </div>
                </TooltipProvider>
              </aside>

              {/* Main Content - Add margin to prevent overlap with fixed sidebar */}
              <main className="flex-1 p-6 ml-[68px]">
                {children}
              </main>
            </div>
          </div>
        </SessionProvider>
      </body>
    </html>
  )
}
