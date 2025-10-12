"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

const data = [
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

export function ReportsChart() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-text-primary">Reports Created Per Month</h3>
        <button className="text-primary text-sm hover:underline">View all</button>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fill: "#7f8c8d", fontSize: 12 }} />
          <YAxis tick={{ fill: "#7f8c8d", fontSize: 12 }} />
          <Bar dataKey="reports" fill="#4a90e2" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
