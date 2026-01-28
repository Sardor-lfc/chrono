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
  LucideIcon,
  HeartPulse,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Toaster } from 'sonner'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { SessionProvider, useSession } from "next-auth/react"
import { MessagesProvider } from "@/contexts/MessagesContext"
import { DataProvider } from "@/contexts/DataProvider"
import { NotificationProvider } from "@/app/Notifications/NotificationContext"
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext"
import GlobalMessagesModal from "@/components/GlobalMessagesModal"
import { SWRConfig } from 'swr'
import { swrConfig } from '@/lib/swr-config'
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation'
import { CommandPalette } from '@/components/CommandPalette'
import { AICopilotWidget } from '@/components/AICopilotWidget'
import { TranslationProvider, useTranslation } from '@/app/Personalization/i18n/TranslationContext'

const inter = Inter({ subsets: ['latin'] });

type SidebarItemKey = 'home' | 'dashboard' | 'projects' | 'kanban' | 'tasks' | 'team' | 'analytics' | 'voiceEntry' | 'aiCopilot' | 'wellness' | 'clientPortal' | 'gamification' | 'personalization' | 'settings';

interface SidebarItem {
  icon: LucideIcon;
  labelKey: SidebarItemKey;
  href: string;
}

const mainSidebarItems: SidebarItem[] = [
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
]

const bottomSidebarItems: SidebarItem[] = [
  { icon: Building2, labelKey: "clientPortal", href: "/ClientPortal" },
  { icon: Trophy, labelKey: "gamification", href: "/Gamification" },
  { icon: Palette, labelKey: "personalization", href: "/Personalization" },
  { icon: Settings, labelKey: "settings", href: "/Settings" },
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
  const { t } = useTranslation();

  const getLabel = (key: SidebarItemKey) => t.sidebar[key];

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
                      {getLabel(item.labelKey)}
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
                      {getLabel(item.labelKey)}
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

// Inner layout that has access to session for translation
function LayoutWithTranslation({ children, isLandingPage }: { children: React.ReactNode; isLandingPage: boolean }) {
  const { data: session } = useSession();

  return (
    <TranslationProvider userEmail={session?.user?.email || undefined}>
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
        <GlobalMessagesModal />
        <CommandPalette />
        <AICopilotWidget />
      </ThemedWrapper>
    </TranslationProvider>
  );
}

function RootLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLandingPage = pathname === '/';

  useKeyboardNavigation();

  return (
    <SWRConfig value={swrConfig}>
      <SessionProvider>
        <ThemeProvider>
          <DataProvider>
            <NotificationProvider>
              <MessagesProvider>
                <LayoutWithTranslation isLandingPage={isLandingPage}>
                  {children}
                </LayoutWithTranslation>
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
