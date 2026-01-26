import { type NextRequest, NextResponse } from "next/server"
import { writeFile, readFile, mkdir } from "fs/promises"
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

async function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true })
  }
}

async function readWaitlistData(): Promise<WaitlistEntry[]> {
  try {
    await ensureDataDir()
    if (!existsSync(WAITLIST_FILE)) {
      return []
    }
    const data = await readFile(WAITLIST_FILE, "utf-8")
    return JSON.parse(data)
  } catch (error) {
    console.error("Error reading waitlist data:", error)
    return []
  }
}

async function writeWaitlistData(data: WaitlistEntry[]) {
  try {
    await ensureDataDir()
    await writeFile(WAITLIST_FILE, JSON.stringify(data, null, 2))
  } catch (error) {
    console.error("Error writing waitlist data:", error)
    throw error
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const entry: WaitlistEntry = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      name: body.name || "",
      email: body.email || "",
      company: body.company || "",
      role: body.role || "",
      investmentRange: body.investmentRange || "",
      message: body.message || "",
      timestamp: body.timestamp || new Date().toISOString(),
      type: body.type || "investor",
    }

    const existingData = await readWaitlistData()
    existingData.push(entry)
    await writeWaitlistData(existingData)

    return NextResponse.json({ success: true, id: entry.id })
  } catch (error) {
    console.error("Error processing waitlist submission:", error)
    return NextResponse.json({ success: false, error: "Failed to save data" }, { status: 500 })
  }
}

export async function GET() {
  try {
    const data = await readWaitlistData()
    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error("Error fetching waitlist data:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch data" }, { status: 500 })
  }
}
