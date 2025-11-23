import { auth } from "@/auth/next-auth"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
  const session = await auth()
  if (!session) {
    redirect("/signin")
  }

  console.log(session.user)

  return (
    <>{JSON.stringify(session.user)}
      Dashboard Page
    </>
  )
}