'use client'

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { useEffect, useState } from "react"
import {
  Bell,
  Menu,
  LogIn,
  UserPlus,
  Sparkles,
  LogOut,
  Home,
  Clock,
  FolderKanban,
  Mail,
  UserSquare2,
  MessageCircle,
  CheckCircle,
  AlertTriangle,
  Info,
  DollarSign,
  UserCheck,
  FileText,
  Calendar
} from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useMessages } from "@/contexts/MessagesContext"

const mainSidebarItems = [
  { icon: Home, label: "Home", href: "/Home" },
  { icon: Clock, label: "Time", href: "/Time" },
  { icon: FolderKanban, label: "Projects", href: "/Projects" },
  { icon: Mail, label: "Tasks", href: "/Tasks" },
  { icon: UserSquare2, label: "Clients", href: "/Clients" },
]

// Mock notification data - different types of notifications
const mockNotifications = [
  {
    id: 1,
    type: 'success',
    icon: CheckCircle,
    title: 'Timesheet Approved',
    message: 'Your timesheet for Week 45 has been approved by Sarah Johnson',
    time: '5 minutes ago',
    color: 'text-green-600'
  },
  {
    id: 2,
    type: 'warning',
    icon: AlertTriangle,
    title: 'Deadline Approaching',
    message: 'Project "Website Redesign" is due in 2 days',
    time: '1 hour ago',
    color: 'text-amber-600'
  },
  {
    id: 3,
    type: 'info',
    icon: Info,
    title: 'New Comment',
    message: 'Mike added a comment on your timesheet entry',
    time: '3 hours ago',
    color: 'text-blue-600'
  },
  {
    id: 4,
    type: 'payment',
    icon: DollarSign,
    title: 'Payment Processed',
    message: 'Invoice #1247 has been paid - $2,450.00',
    time: '5 hours ago',
    color: 'text-emerald-600'
  },
  {
    id: 5,
    type: 'user',
    icon: UserCheck,
    title: 'New Team Member',
    message: 'Emma Williams joined the Marketing team',
    time: '1 day ago',
    color: 'text-purple-600'
  },
  {
    id: 6,
    type: 'document',
    icon: FileText,
    title: 'Report Ready',
    message: 'Monthly productivity report is ready for download',
    time: '1 day ago',
    color: 'text-indigo-600'
  },
  {
    id: 7,
    type: 'event',
    icon: Calendar,
    title: 'Meeting Reminder',
    message: 'Team standup meeting tomorrow at 10:00 AM',
    time: '2 days ago',
    color: 'text-pink-600'
  }
]

export default function Header() {
  const { data: session, status } = useSession()
  const { openMessages, unreadCount } = useMessages()
  const [notificationOpen, setNotificationOpen] = useState(false)

  // If frontend starts first and backend is down, sign out stale sessions
  useEffect(() => {
    const verifyBackendAndSession = async () => {
      if (status !== "authenticated") return

      try {
        const headers: HeadersInit = {}
        const accessToken = (session as any)?.accessToken as string | undefined
        if (accessToken) headers["Authorization"] = `Bearer ${accessToken}`

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/profile`, { headers })
        if (!response.ok) {
          await signOut({ callbackUrl: "/login" })
        }
      } catch (_) {
        await signOut({ callbackUrl: "/login" })
      }
    }

    verifyBackendAndSession()
  }, [status, session])

  const handleLogout = () => {
    signOut({ callbackUrl: "/" })
  }

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-white px-4 shadow-sm">
      <div className="flex items-center gap-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64">
            <nav className="flex flex-col gap-4 pt-4">
              {mainSidebarItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 transition-colors hover:text-gray-900 hover:bg-gray-100"
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
        <Link href="/" className="flex items-center gap-2">
           
          <span className="text-xl font-bold">Chrono</span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={openMessages}
          className="relative"
        >
          <MessageCircle className="h-5 w-5" />
          {/* Show unread count badge only if there are unread messages */}
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </Button>

        <Popover open={notificationOpen} onOpenChange={setNotificationOpen}>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {/* Red badge showing notification count */}
              <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                7
              </span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="end">
            <div className="flex items-center justify-between border-b px-4 py-3">
              <h3 className="font-semibold text-gray-900">Notifications</h3>
              <span className="text-xs text-gray-500 bg-red-100 px-2 py-1 rounded-full">
                7 new
              </span>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {mockNotifications.map((notification) => {
                const IconComponent = notification.icon
                return (
                  <div
                    key={notification.id}
                    className="border-b last:border-b-0 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <div className="flex gap-3">
                      <div className={`flex-shrink-0 ${notification.color}`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">
                          {notification.title}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="border-t px-4 py-3">
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium w-full text-center">
                View all notifications
              </button>
            </div>
          </PopoverContent>
        </Popover>
        
        {status === "loading" ? (
          <div>Loading...</div>
        ) : session ? (
          // Show user info and logout when logged in
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>
                {session.user?.name?.charAt(0).toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            <span className="font-medium text-gray-700">
              {session.user?.name || session.user?.email}
            </span>
            <Button 
              variant="outline" 
              size="default"
              onClick={handleLogout}
              className="group relative overflow-hidden border border-red-200 hover:border-red-300 hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100 transition-all duration-300"
            >
              <LogOut className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-medium text-red-600">Logout</span>
            </Button>
          </div>
        ) : (
          // Show login/register when not logged in
          <div className="flex items-center gap-3">
          
            <Link href="/login">
              <Button 
                variant="ghost" 
                size="default"
                className="group relative overflow-hidden border border-gray-200 hover:border-blue-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300"
              >
                <LogIn className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-medium">Login</span>
              </Button>
            </Link>
            <Link href="/register">
              <Button 
                variant="default" 
                size="default"
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
              >
                <UserPlus className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-medium">Register</span>
                <Sparkles className="h-3 w-3 ml-1 opacity-70 group-hover:opacity-100 group-hover:animate-pulse" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  )
} 