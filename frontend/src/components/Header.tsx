'use client'

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { logoutUser } from "@/lib/api/auth/authApi"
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
  Activity,
  LayoutGrid,
  CheckSquare,
  Users,
  BarChart3,
  MicVocal,
  Bot,
  HeartPulse,
  Building2,
  Trophy,
  Palette,
  Settings,
  ClipboardCheck,
  LucideIcon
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
import { useNotifications } from "@/app/Notifications/NotificationContext"
import NotificationList from "@/app/Notifications/components/NotificationList"
import { useTheme } from "@/contexts/ThemeContext"
import { useTranslation } from "@/app/Personalization/i18n/TranslationContext"
import { TimerWidget } from "@/components/TimerWidget"

type SidebarItemKey = 'home' | 'dashboard' | 'projects' | 'kanban' | 'tasks' | 'team' | 'analytics' | 'voiceEntry' | 'aiCopilot' | 'wellness' | 'weeklyReview' | 'clientPortal' | 'gamification' | 'personalization' | 'settings';

interface MobileSidebarItem {
  icon: LucideIcon;
  labelKey: SidebarItemKey;
  href: string;
}

const mobileNavMain: MobileSidebarItem[] = [
  { icon: Home, labelKey: "home", href: "/Home" },
  { icon: Activity, labelKey: "dashboard", href: "/Dashboard" },
  { icon: FolderKanban, labelKey: "projects", href: "/Projects" },
  { icon: LayoutGrid, labelKey: "kanban", href: "/Kanban" },
  { icon: CheckSquare, labelKey: "tasks", href: "/Tasks" },
  { icon: Users, labelKey: "team", href: "/TeamDashboard" },
  { icon: BarChart3, labelKey: "analytics", href: "/AdvancedAnalytics" },
  { icon: MicVocal, labelKey: "voiceEntry", href: "/VoiceTimeEntry" },
  { icon: Bot, labelKey: "aiCopilot", href: "/AICopilot" },
  { icon: HeartPulse, labelKey: "wellness", href: "/Wellness" },
  { icon: ClipboardCheck, labelKey: "weeklyReview", href: "/WeeklyReview" },
]

const mobileNavBottom: MobileSidebarItem[] = [
  { icon: Building2, labelKey: "clientPortal", href: "/ClientPortal" },
  { icon: Trophy, labelKey: "gamification", href: "/Gamification" },
  { icon: Palette, labelKey: "personalization", href: "/Personalization" },
  { icon: Settings, labelKey: "settings", href: "/Settings" },
]

function Header() {
  const { data: session, status } = useSession()
  const { openMessages, unreadCount } = useMessages()
  const { unreadCount: notificationUnreadCount } = useNotifications()
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { themeColors, themeVersion } = useTheme()
  const { t } = useTranslation()
  const pathname = usePathname()

  const getLabel = (key: SidebarItemKey) => t.sidebar[key];

  const handleLogout = async () => {
    await logoutUser()
    signOut({ callbackUrl: "/" })
  }

  return (
    <header
      key={`header-${themeVersion}`}
      className="sticky top-0 z-50 flex h-16 items-center justify-between border-b px-4 shadow-sm transition-colors duration-300"
      style={{ backgroundColor: themeColors.background, borderColor: themeColors.secondary }}
    >
      <div className="flex items-center gap-4">
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="sm:hidden">
              <Menu className="h-5 w-5" style={{ color: themeColors.secondary }} />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-72 p-0 overflow-y-auto"
            style={{ backgroundColor: themeColors.background }}
            closeButtonStyle={{ color: themeColors.secondary }}
          >
            <div className="flex items-center px-5 py-4 border-b" style={{ borderColor: themeColors.secondary + '20' }}>
              <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
                <path d="M10 6 H22 L17 14 H15 L10 6Z" fill={themeColors.primary} opacity="0.95" />
                <path d="M10 26 H22 L17 18 H15 L10 26Z" fill={themeColors.primary} opacity="0.6" />
                <circle cx="16" cy="19" r="1.5" fill={themeColors.primary} opacity="0.8" />
                <circle cx="14.5" cy="20.5" r="1" fill={themeColors.primary} opacity="0.5" />
                <rect x="9" y="5" width="14" height="2" rx="1" fill={themeColors.primary} />
                <rect x="9" y="25" width="14" height="2" rx="1" fill={themeColors.primary} />
              </svg>
            </div>

            <nav className="flex flex-col gap-1 px-3 py-3">
              {mobileNavMain.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors"
                    style={
                      isActive
                        ? { backgroundColor: themeColors.primary, color: '#fff' }
                        : { color: themeColors.secondary }
                    }
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    <span className="text-sm font-medium">{getLabel(item.labelKey)}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mx-3 border-t" style={{ borderColor: themeColors.secondary + '20' }} />

            <nav className="flex flex-col gap-1 px-3 py-3">
              {mobileNavBottom.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors"
                    style={
                      isActive
                        ? { backgroundColor: themeColors.primary, color: '#fff' }
                        : { color: themeColors.secondary }
                    }
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    <span className="text-sm font-medium">{getLabel(item.labelKey)}</span>
                  </Link>
                );
              })}
            </nav>
          </SheetContent>
        </Sheet>
        <Link href="/" className="flex items-center group/logo">
          <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8 transition-transform duration-300 group-hover/logo:scale-110">
            <path d="M10 6 H22 L17 14 H15 L10 6Z" fill={themeColors.primary} opacity="0.95" />
            <path d="M10 26 H22 L17 18 H15 L10 26Z" fill={themeColors.primary} opacity="0.6" />
            <circle cx="16" cy="19" r="1.5" fill={themeColors.primary} opacity="0.8">
              <animate attributeName="cy" values="19;21;19" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="14.5" cy="20.5" r="1" fill={themeColors.primary} opacity="0.5">
              <animate attributeName="cy" values="20.5;22;20.5" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <rect x="9" y="5" width="14" height="2" rx="1" fill={themeColors.primary} />
            <rect x="9" y="25" width="14" height="2" rx="1" fill={themeColors.primary} />
          </svg>
        </Link>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {session && <TimerWidget />}

        <Button
          variant="ghost"
          size="icon"
          onClick={openMessages}
          className="relative"
        >
          <MessageCircle className="h-5 w-5" style={{ color: themeColors.secondary }} />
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
              <Bell className="h-5 w-5" style={{ color: themeColors.secondary }} />
              {/* Red badge showing notification count */}
              {notificationUnreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                  {notificationUnreadCount > 9 ? '9+' : notificationUnreadCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="end">
            <NotificationList />
          </PopoverContent>
        </Popover>
        
        {status === "loading" ? (
          <div>Loading...</div>
        ) : session ? (
          // Show user info and logout when logged in
          <div className="flex items-center gap-2 sm:gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback>
                {session.user?.name?.charAt(0).toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            <span
              className="font-medium transition-colors hidden sm:inline"
              style={{ color: themeColors.secondary }}
            >
              {session.user?.name || session.user?.email}
            </span>
            <Button
              variant="outline"
              size="default"
              onClick={handleLogout}
              className="group relative overflow-hidden border border-red-200 hover:border-red-300 hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100 transition-all duration-300"
            >
              <LogOut className="h-4 w-4 sm:mr-2 group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-medium text-red-600 hidden sm:inline">Logout</span>
            </Button>
          </div>
        ) : (
          // Show login/register when not logged in
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/login">
              <Button
                variant="ghost"
                size="default"
                className="group relative overflow-hidden border border-gray-200 hover:border-blue-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 px-2 sm:px-4"
              >
                <LogIn className="h-4 w-4 sm:mr-2 group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-medium hidden sm:inline">Login</span>
              </Button>
            </Link>
            <Link href="/register">
              <Button
                variant="default"
                size="default"
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 px-2 sm:px-4"
              >
                <UserPlus className="h-4 w-4 sm:mr-2 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-medium hidden sm:inline">Register</span>
                <Sparkles className="h-3 w-3 ml-1 opacity-70 group-hover:opacity-100 group-hover:animate-pulse hidden sm:inline" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header 