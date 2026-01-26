import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { readFile } from "fs/promises"
import { existsSync } from "fs"
import path from "path"

const DATA_DIR = path.join(process.cwd(), "data")
const WAITLIST_FILE = path.join(DATA_DIR, "waitlist.json")

interface WaitlistEntry {
  id: string
  name: string
  email: string
  company: string
  role: string
  investmentRange: string
  message: string
  timestamp: string
  type: string
}

export async function GET() {
  try {
    const cookieStore = cookies()
    const adminSession = cookieStore.get("admin-session")

    if (!adminSession || adminSession.value !== "authenticated") {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    // Read and return waitlist data
    let waitlistData: WaitlistEntry[] = []
    if (existsSync(WAITLIST_FILE)) {
      const data = await readFile(WAITLIST_FILE, "utf-8")
      waitlistData = JSON.parse(data)
    }

    return NextResponse.json({ success: true, authenticated: true, data: waitlistData })
  } catch (error) {
    console.error("Dashboard auth check error:", error)
    return NextResponse.json({ success: false, error: "Authentication check failed" }, { status: 500 })
  }
}
