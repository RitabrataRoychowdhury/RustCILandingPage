"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Download, LogOut, Mail, Building, DollarSign, Calendar, Loader2, RefreshCw } from "lucide-react"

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

export default function AdminDashboard() {
  const [waitlistData, setWaitlistData] = useState<WaitlistEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDownloading, setIsDownloading] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const router = useRouter()

  useEffect(() => {
    checkAuth()
    fetchWaitlistData()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch("/api/admin/dashboard")
      if (!response.ok) {
        router.push("/admin")
      }
    } catch (error) {
      router.push("/admin")
    }
  }

  const fetchWaitlistData = async () => {
    try {
      const response = await fetch("/api/admin/dashboard")
      const data = await response.json()
      if (data.success) {
        setWaitlistData(data.data || [])
      } else {
        console.error("Failed to fetch data:", data.error)
      }
    } catch (error) {
      console.error("Error fetching waitlist data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await fetchWaitlistData()
    setIsRefreshing(false)
  }

  const handleDownload = async () => {
    setIsDownloading(true)
    try {
      const response = await fetch("/api/admin/download")
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `valkoreci-waitlist-${new Date().toISOString().split("T")[0]}.json`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error("Download error:", error)
    } finally {
      setIsDownloading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" })
      router.push("/admin")
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">ValkoreCI Admin</h1>
              <p className="text-muted-foreground">Investor Waitlist Dashboard</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
                <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Button variant="outline" size="sm" onClick={handleDownload} disabled={isDownloading}>
                {isDownloading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Download JSON
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{waitlistData.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">With Investment Range</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{waitlistData.filter((entry) => entry.investmentRange).length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">With Company</CardTitle>
              <Building className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{waitlistData.filter((entry) => entry.company).length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {
                  waitlistData.filter((entry) => {
                    const entryDate = new Date(entry.timestamp)
                    const weekAgo = new Date()
                    weekAgo.setDate(weekAgo.getDate() - 7)
                    return entryDate > weekAgo
                  }).length
                }
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Waitlist Entries */}
        <Card>
          <CardHeader>
            <CardTitle>Investor Waitlist Entries</CardTitle>
            <CardDescription>All submissions from the investor waitlist form</CardDescription>
          </CardHeader>
          <CardContent>
            {waitlistData.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No waitlist entries yet.</div>
            ) : (
              <div className="space-y-4">
                {waitlistData.map((entry) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border border-border rounded-lg p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h3 className="font-semibold text-foreground">{entry.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Mail className="h-4 w-4" />
                          {entry.email}
                        </div>
                      </div>
                      <Badge variant="secondary">{formatDate(entry.timestamp)}</Badge>
                    </div>

                    {(entry.company || entry.role) && (
                      <div className="flex items-center gap-4 text-sm">
                        {entry.company && (
                          <div className="flex items-center gap-1">
                            <Building className="h-4 w-4 text-muted-foreground" />
                            <span>{entry.company}</span>
                          </div>
                        )}
                        {entry.role && <div className="text-muted-foreground">{entry.role}</div>}
                      </div>
                    )}

                    {entry.investmentRange && (
                      <div className="flex items-center gap-1 text-sm">
                        <DollarSign className="h-4 w-4 text-green-600" />
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          {entry.investmentRange}
                        </Badge>
                      </div>
                    )}

                    {entry.message && (
                      <div className="bg-muted/50 rounded-md p-3 text-sm">
                        <p className="text-muted-foreground">{entry.message}</p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
