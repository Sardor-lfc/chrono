import { LogOutButton } from "@/auth/nextjs/components/LogOutButton"
import { getCurrentUser } from "@/auth/nextjs/currentUser"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { 
  Bell, 
  Home, 
  LineChart, 
  Mail, 
  Menu, 
  Settings, 
  Users,
  Clock,
  Target,
  FolderKanban,
  Command,
  BarChart3,
  UserSquare2,
  PowerOff
} from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const mainSidebarItems = [
  { icon: Home, label: "Home", href: "/Home" },
  { icon: BarChart3, label: "Productivity", href: "/Productivity" },
  { icon: LineChart, label: "Insights", href: "/Insights" },
  { icon: FolderKanban, label: "Projects", href: "/Projects" },
  { icon: Mail, label: "Tasks", href: "/Tasks" },
  { icon: Users, label: "Categories", href: "/Categories" },
  { icon: Clock, label: "Time", href: "/Time" },
  { icon: Target, label: "Goals", href: "/Goals" },
  { icon: UserSquare2, label: "Clients", href: "/Clients" },
]

const bottomSidebarItems = [
  { icon: Command, label: "Command", href: "/Comand" },
  { icon: Settings, label: "Setting", href: "/Setting" },
]

export default async function HomePage() {
  const fullUser = await getCurrentUser({ withFullUser: true })

  if (!fullUser) {
    return (
      <div className="flex gap-4 p-4">
        <Button asChild>
          <Link href="/sign-in">Sign In</Link>
        </Button>
        <Button asChild>
          <Link href="/sign-up">Sign Up</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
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
            <span className="text-xl font-bold">Dashboard</span>
          </Link>
        </div>

        <div className="flex-1 px-20">
          <Input
            type="search"
            placeholder="Search..."
            className="max-w-xl mx-auto"
          />
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
          <Avatar>
       
            <AvatarFallback>{fullUser.name?.[0]}</AvatarFallback>
          </Avatar>
        </div>
      </header>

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
                
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="w-full">
                      <LogOutButton 
                        className={cn(
                          "w-full flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 transition-colors hover:text-gray-900 hover:bg-gray-100",
                          "overflow-hidden whitespace-nowrap"
                        )}
                      >
                        <PowerOff className="h-5 w-5 flex-shrink-0" />
                        <span>Logout</span>
                      </LogOutButton>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    Logout
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
          </TooltipProvider>
        </aside>

        {/* Main Content - Add margin to prevent overlap with fixed sidebar */}
        <main className="flex-1 p-6 ml-[68px]">
          <Card>
            <CardHeader>
              <CardTitle>Welcome back, {fullUser.name}</CardTitle>
              <CardDescription>Role: {fullUser.role}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {/* Add your dashboard content here */}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}