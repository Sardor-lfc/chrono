import { getCurrentUser } from "@/auth/nextjs/currentUser"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default async function HomePage() {
  const fullUser = await getCurrentUser({ withFullUser: true })

  if (!fullUser) {
    return null
  }

  return (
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
  )
}