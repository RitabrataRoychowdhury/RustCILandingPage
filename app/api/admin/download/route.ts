import { NextResponse } from "next/server"
import { readFile } from "fs/promises"
import { existsSync } from "fs"
import path from "path"
import { cookies } from "next/headers"

const DATA_DIR = path.join(process.cwd(), "data")
const WAITLIST_FILE = path.join(DATA_DIR, "waitlist.json")

export async function GET() {
  try {
    // Check admin authentication
    const cookieStore = cookies()
    const adminSession = cookieStore.get("admin-session")

    if (!adminSession || adminSession.value !== "authenticated") {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    if (!existsSync(WAITLIST_FILE)) {
      return NextResponse.json({ success: false, error: "No data found" }, { status: 404 })
    }

    const data = await readFile(WAITLIST_FILE, "utf-8")
    const timestamp = new Date().toISOString().split("T")[0]

    return new NextResponse(data, {
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="rustci-waitlist-${timestamp}.json"`,
      },
    })
  } catch (error) {
    console.error("Download error:", error)
    return NextResponse.json({ success: false, error: "Download failed" }, { status: 500 })
  }
}
