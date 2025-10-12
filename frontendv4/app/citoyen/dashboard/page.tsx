"use client"

import Link from "next/link"
import {
  User,
  Gift,
  Award,
  Bell,
  Search,
  Menu,
  Plus,
  Eye,
  MapPin,
  Crown,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Cell, Pie, PieChart, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Data for Reports Created Per Month
const monthlyReportsData = [
  { month: "Jan", reports: 12 },
  { month: "Feb", reports: 19 },
  { month: "Mar", reports: 15 },
  { month: "Apr", reports: 25 },
  { month: "May", reports: 22 },
  { month: "Jun", reports: 30 },
  { month: "Jul", reports: 28 },
  { month: "Aug", reports: 35 },
  { month: "Sep", reports: 32 },
  { month: "Oct", reports: 40 },
  { month: "Nov", reports: 38 },
  { month: "Dec", reports: 45 },
]

// Data for Report Status Distribution
const statusDistributionData = [
  { name: "Completed", value: 45, fill: "#00a86b" },
  { name: "In Progress", value: 30, fill: "#3b82f6" },
  { name: "Pending", value: 15, fill: "#f59e0b" },
  { name: "Rejected", value: 10, fill: "#ef4444" },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img src="/placeholder.svg?height=40&width=40" alt="Logo" className="w-10 h-10" />
              <h1 className="text-2xl font-bold text-[#00a86b]">Mouchkilati</h1>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="/dashboard" className="text-gray-900 hover:text-[#00a86b] font-medium">
                Dashboard
              </Link>
              <Link href="/citoyen/signalements" className="text-gray-600 hover:text-[#00a86b]">
                Reports
              </Link>
              <Link href="/community" className="text-gray-600 hover:text-[#00a86b]">
                Community
              </Link>
              <Link href="/leaderboard" className="text-gray-600 hover:text-[#00a86b]">
                Leaderboard
              </Link>
              <Link href="/chat" className="text-gray-600 hover:text-[#00a86b]">
                Chat
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Search size={20} className="text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg relative">
                <Bell size={20} className="text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg md:hidden">
                <Menu size={20} className="text-gray-600" />
              </button>
              <div className="hidden md:flex items-center gap-2">
                <div className="w-8 h-8 bg-[#00a86b] rounded-full"></div>
                <span className="text-sm font-medium">Sarah M.</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome banner with red to green gradient */}
        <div className="bg-gradient-to-r from-red-400 via-orange-400 to-green-500 rounded-2xl p-8 mb-8 text-white">
          <h2 className="text-3xl font-bold mb-2">Welcome back, Sarah!</h2>
          <p className="text-white/90 mb-6">
            You've earned 340 points this week. Keep up the great work in making your community better!
          </p>
          <Link href="/new-report">
            <button className="bg-white text-[#00a86b] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              + Create New Report
            </button>
          </Link>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Reports Created Per Month Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Reports Created Per Month</h3>
            <ChartContainer
              config={{
                reports: {
                  label: "Reports",
                  color: "#3b82f6",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyReportsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="reports" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>

          {/* Report Status Distribution Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Report Status Distribution</h3>
            <ChartContainer
              config={{
                completed: { label: "Completed", color: "#00a86b" },
                inProgress: { label: "In Progress", color: "#3b82f6" },
                pending: { label: "Pending", color: "#f59e0b" },
                rejected: { label: "Rejected", color: "#ef4444" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                    labelLine={false}
                  >
                    {statusDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} stroke="#fff" strokeWidth={2} />
                    ))}
                  </Pie>
                  <ChartTooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
                            <p className="text-sm font-semibold" style={{ color: payload[0].payload.fill }}>
                              {payload[0].name}
                            </p>
                            <p className="text-sm text-gray-600">{payload[0].value}%</p>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={50}
                    formatter={(value, entry: any) => (
                      <span className="text-sm text-gray-700 font-medium">{entry.payload.name}</span>
                    )}
                    iconType="circle"
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Recent Activity - Left Column */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
                <button className="text-[#00a86b] text-sm hover:underline font-medium">View All</button>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-6 h-6 bg-[#00a86b] rounded-full flex items-center justify-center text-white text-xs font-bold">
                      P
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900">Pothole on Rue Mohammed V</p>
                    <p className="text-xs text-gray-500 mt-0.5">Large pothole causing traffic issues near the market</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                      Completed
                    </span>
                  </div>
                  <span className="text-xs text-gray-400 whitespace-nowrap">2 hours ago</span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      W
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900">Water Leak - Quartier Administratif</p>
                    <p className="text-xs text-gray-500 mt-0.5">Broken water pipe flooding the sidewalk</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                      In Progress
                    </span>
                  </div>
                  <span className="text-xs text-gray-400 whitespace-nowrap">1 day ago</span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      S
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900">Street Light Out - Avenue Hassan II</p>
                    <p className="text-xs text-gray-500 mt-0.5">Multiple street lights not working, safety concern</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full font-medium">
                      Pending Review
                    </span>
                  </div>
                  <span className="text-xs text-gray-400 whitespace-nowrap">3 days ago</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions & Community Updates - Middle & Right Columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Link href="/new-report">
                  <button className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all text-center group w-full">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-[#00a86b] transition-colors">
                      <Plus className="text-gray-600 group-hover:text-white transition-colors" size={24} />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">Create New Report</p>
                    <p className="text-xs text-gray-500 mt-1">Report a new issue in your area</p>
                  </button>
                </Link>

                <button className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all text-center group">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-purple-600 transition-colors">
                    <Gift className="text-gray-600 group-hover:text-white transition-colors" size={24} />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">View Rewards</p>
                  <p className="text-xs text-gray-500 mt-1">Check your earned rewards and badges</p>
                </button>

                <button className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all text-center group">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-green-600 transition-colors">
                    <User className="text-gray-600 group-hover:text-white transition-colors" size={24} />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">Edit Profile</p>
                  <p className="text-xs text-gray-500 mt-1">Update your personal information</p>
                </button>

                <button className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all text-center group">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-orange-600 transition-colors">
                    <MapPin className="text-gray-600 group-hover:text-white transition-colors" size={24} />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">Explore Map</p>
                  <p className="text-xs text-gray-500 mt-1">View issues on an interactive map</p>
                </button>
              </div>
            </div>

            {/* Recent Notifications & Community Updates */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Recent Notifications */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Recent Notifications</h3>
                  <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full font-semibold">3 New</span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="text-purple-600" size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">Report Status Updated</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Your water leak report has been marked as completed
                      </p>
                      <span className="text-xs text-gray-400 mt-1 block">2 hours ago</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Gift className="text-[#00a86b]" size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">Points Earned</p>
                      <p className="text-xs text-gray-500 mt-0.5">You earned 25 points for your recent report</p>
                      <span className="text-xs text-gray-400 mt-1 block">5 hours ago</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Crown className="text-purple-600" size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">Achievement Unlocked</p>
                      <p className="text-xs text-gray-500 mt-0.5">Congratulations! You've earned Level 3 Reporter</p>
                      <span className="text-xs text-gray-400 mt-1 block">2 hours ago</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Community Updates */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Community Updates</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Eye className="text-purple-600" size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">New Feature: Photo Upload</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        You can now attach multiple photos to your reports for better documentation
                      </p>
                      <span className="text-xs text-gray-400 mt-1 block">1 day ago</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bell className="text-orange-600" size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">Maintenance Schedule</p>
                      <p className="text-xs text-gray-500 mt-0.5">Scheduled maintenance on Avenue Agdal this weekend</p>
                      <span className="text-xs text-gray-400 mt-1 block">2 days ago</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="text-[#00a86b]" size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">Community Meeting</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Join our monthly community meeting this Friday at 7 PM
                      </p>
                      <span className="text-xs text-gray-400 mt-1 block">3 days ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Logo and Description */}
              <div className="md:col-span-1">
                <div className="flex items-center gap-2 mb-4">
                  <img src="/placeholder.svg?height=32&width=32" alt="Mouchkilati Logo" className="w-8 h-8" />
                  <span className="text-xl font-bold text-[#00a86b]">Mouchkilati</span>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Mouchkilati is a civic engagement platform that connects citizens with their local authorities to
                  report issues, track progress, and build stronger communities together.
                </p>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#00a86b] hover:text-white transition-colors"
                  >
                    <Facebook size={16} />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#00a86b] hover:text-white transition-colors"
                  >
                    <Twitter size={16} />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#00a86b] hover:text-white transition-colors"
                  >
                    <Instagram size={16} />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#00a86b] hover:text-white transition-colors"
                  >
                    <Linkedin size={16} />
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li>
                    <Link href="/create-report" className="text-sm text-gray-600 hover:text-[#00a86b]">
                      Create Report
                    </Link>
                  </li>
                  <li>
                    <Link href="/my-reports" className="text-sm text-gray-600 hover:text-[#00a86b]">
                      My Reports
                    </Link>
                  </li>
                  <li>
                    <Link href="/community-map" className="text-sm text-gray-600 hover:text-[#00a86b]">
                      Community Map
                    </Link>
                  </li>
                  <li>
                    <Link href="/leaderboard" className="text-sm text-gray-600 hover:text-[#00a86b]">
                      Leaderboard
                    </Link>
                  </li>
                  <li>
                    <Link href="/rewards" className="text-sm text-gray-600 hover:text-[#00a86b]">
                      Rewards
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Support</h4>
                <ul className="space-y-2">
                  <li>
                    <Link href="/help" className="text-sm text-gray-600 hover:text-[#00a86b]">
                      Help Center
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="text-sm text-gray-600 hover:text-[#00a86b]">
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy" className="text-sm text-gray-600 hover:text-[#00a86b]">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="text-sm text-gray-600 hover:text-[#00a86b]">
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="text-sm text-gray-600 hover:text-[#00a86b]">
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Status */}
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Status</h4>
                <ul className="space-y-2">
                  <li className="text-sm text-gray-600">Version 2.1.0</li>
                  <li className="text-sm text-gray-600">Status: All systems operational</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-200 mt-8 pt-8 text-center">
              <p className="text-sm text-gray-500">
                © 2025 Mouchkilati. All rights reserved. Built with ❤️ for stronger communities
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
