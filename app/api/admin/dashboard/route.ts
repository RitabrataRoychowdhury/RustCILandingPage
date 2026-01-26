import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET() {
  try {
    const cookieStore = cookies()
    const adminSession = cookieStore.get("admin-session")

    if (!adminSession || adminSession.value !== "authenticated") {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    return NextResponse.json({ success: true, authenticated: true })
  } catch (error) {
    console.error("Dashboard auth check error:", error)
    return NextResponse.json({ success: false, error: "Authentication check failed" }, { status: 500 })
  }
}
