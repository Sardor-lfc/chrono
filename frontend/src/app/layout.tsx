'use client'

import { Inter } from 'next/font/google';
import "./globals.css";
import Header from "@/components/Header"
import Link from "next/link"
import { usePathname } from 'next/navigation'
import {
  Home,
  Clock,
  FolderKanban,
  CheckSquare,
  UserSquare2,
  Command,
  Settings,
  Users,
  BarChart3,
  Building2,
  Trophy,
  Settings2,
  Brain,
  MicVocal,
  UserCircle,
  Bot,
  Activity,
  Palette,
  LayoutGrid,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Toaster } from 'sonner'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { SessionProvider } from "next-auth/react"
import { MessagesProvider } from "@/contexts/MessagesContext"
import { DataProvider } from "@/contexts/DataProvider"
import { NotificationProvider } from "@/app/Notifications/NotificationContext"
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext"
import GlobalMessagesModal from "@/components/GlobalMessagesModal"
import { SWRConfig } from 'swr'
import { swrConfig } from '@/lib/swr-config'
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation'
import { CommandPalette } from '@/components/CommandPalette'

const inter = Inter({ subsets: ['latin'] });

const mainSidebarItems = [
  { icon: Home, label: "Home", href: "/Home" },
  { icon: Activity, label: "Dashboard", href: "/Dashboard" },
  { icon: FolderKanban, label: "Projects", href: "/Projects" },
  { icon: LayoutGrid, label: "Kanban", href: "/Kanban" },
  { icon: CheckSquare, label: "Tasks", href: "/Tasks" },
  { icon: Users, label: "Team", href: "/TeamDashboard" },
  { icon: BarChart3, label: "Analytics", href: "/AdvancedAnalytics" },
  { icon: MicVocal, label: "Voice Entry", href: "/VoiceTimeEntry" },
]

const bottomSidebarItems = [
  { icon: Building2, label: "Client Portal", href: "/ClientPortal" },
  { icon: Trophy, label: "Gamification", href: "/Gamification" },
  { icon: Palette, label: "Personalization", href: "/Personalization" },
  { icon: Settings, label: "Settings", href: "/Settings" },
]

// Themed wrapper that applies background color from theme context
function ThemedWrapper({ children, isLandingPage }: { children: React.ReactNode; isLandingPage: boolean }) {
  const { themeColors, themeVersion } = useTheme();

  // landing page uses its own styling
  if (isLandingPage) {
    return <div className="min-h-screen">{children}</div>;
  }

  // themeVersion in key forces re-render when theme changes from database
  return (
    <div
      key={`themed-wrapper-${themeVersion}`}
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: themeColors.background }}
    >
      {children}
    </div>
  );
}

// Sidebar component - uses themeVersion to ensure re-render when theme changes
function Sidebar() {
  const pathname = usePathname();
  const { themeColors, themeVersion } = useTheme();

  return (
    <aside
      key={`sidebar-${themeVersion}`}
      className="hidden sm:flex flex-col fixed left-0 top-16 gap-2 p-3 border-r h-[calc(100vh-4rem)] w-[60px] hover:w-[200px] transition-all duration-300 z-10 group"
      style={{ backgroundColor: themeColors.background, borderColor: themeColors.secondary + '30' }}
    >
      <TooltipProvider>
        <div className="flex flex-col h-full">
          <div className="flex flex-col gap-2">
            {mainSidebarItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <div key={item.href} className="relative">
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center rounded-md p-2 transition-colors w-full h-10"
                    )}
                    style={
                      isActive
                        ? { backgroundColor: themeColors.primary, color: '#ffffff', borderRadius: '6px' }
                        : { color: themeColors.secondary }
                    }
                    prefetch={true}
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    <span className="ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                      {item.label}
                    </span>
                  </Link>
                </div>
              );
            })}

            {bottomSidebarItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <div key={item.href} className="relative">
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center rounded-md p-2 transition-colors w-full h-10"
                    )}
                    style={
                      isActive
                        ? { backgroundColor: themeColors.primary, color: '#ffffff', borderRadius: '6px' }
                        : { color: themeColors.secondary }
                    }
                    prefetch={true}
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    <span className="ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                      {item.label}
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </TooltipProvider>
    </aside>
  );
}

function RootLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLandingPage = pathname === '/';

  // enable keyboard navigation
  useKeyboardNavigation();

  return (
    <SWRConfig value={swrConfig}>
      <SessionProvider>
        <ThemeProvider>
          <DataProvider>
            <NotificationProvider>
              <MessagesProvider>
              <ThemedWrapper isLandingPage={isLandingPage}>
                {!isLandingPage && <Header />}
                <div className="flex">
                  {!isLandingPage && <Sidebar />}
                  <main className={cn(
                    "flex-1",
                    !isLandingPage && "sm:ml-[60px] ml-0"
                  )}>
                    {children}
                  </main>
                </div>
                {/* Global Messages Modal */}
                <GlobalMessagesModal />

                {/* Command Palette */}
                <CommandPalette />
              </ThemedWrapper>
              <Toaster richColors position="top-right" />
              </MessagesProvider>
            </NotificationProvider>
          </DataProvider>
        </ThemeProvider>
      </SessionProvider>
    </SWRConfig>
  );
}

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
        <RootLayoutClient>
          {children}
        </RootLayoutClient>
      </body>
    </html>
  )
}
