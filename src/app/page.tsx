"use client";

import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

// Sample growth data (monthly). Replace with real API/props as needed.
const data = [
  { month: "Jan", weight: 3.1, height: 50, head: 34 },
  { month: "Feb", weight: 3.5, height: 52, head: 35 },
  { month: "Mar", weight: 4.0, height: 54, head: 36 },
  { month: "Apr", weight: 4.4, height: 56, head: 37 },
  { month: "May", weight: 4.9, height: 58, head: 38 },
  { month: "Jun", weight: 5.3, height: 60, head: 39 },
  { month: "Jul", weight: 5.9, height: 62, head: 40 },
  { month: "Aug", weight: 6.4, height: 64, head: 41 },
  { month: "Sep", weight: 6.8, height: 65, head: 42 },
  { month: "Oct", weight: 7.2, height: 66, head: 42.5 },
  { month: "Nov", weight: 7.6, height: 67, head: 43 },
  { month: "Dec", weight: 8.0, height: 68, head: 44 },
];

export default function GrowthMonitoringPage() {
  return (
    <main className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-6">
        <header className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold">Growth Monitoring</h1>
            <p className="text-sm text-gray-500">Monthly weight, height and head circumference</p>
          </div>
          <div className="text-sm">
            <button className="px-3 py-1 rounded-md border">Export CSV</button>
          </div>
        </header>

        <section className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" orientation="left" label={{ value: "Weight (kg)", angle: -90, position: "insideLeft" }} />
              <YAxis yAxisId="right" orientation="right" allowDecimals={false} label={{ value: "Height / Head (cm)", angle: 90, position: "insideRight" }} />
              <Tooltip />
              <Legend verticalAlign="top" />

              {/* Weight uses left Y axis */}
              <Line yAxisId="left" type="monotone" dataKey="weight" name="Weight (kg)" stroke="#2b6cb0" strokeWidth={3} dot={{ r: 3 }} />

              {/* Height and head use right Y axis (share scale) */}
              <Line yAxisId="right" type="monotone" dataKey="height" name="Height (cm)" stroke="#38a169" strokeWidth={3} dot={{ r: 3 }} />
              <Line yAxisId="right" type="monotone" dataKey="head" name="Head (cm)" stroke="#dd6b20" strokeWidth={3} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </section>

        <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 border rounded-lg">
            <h3 className="text-sm text-gray-600">Latest weight</h3>
            <p className="text-xl font-medium">{data[data.length - 1].weight} kg</p>
          </div>
          <div className="p-3 border rounded-lg">
            <h3 className="text-sm text-gray-600">Latest height</h3>
            <p className="text-xl font-medium">{data[data.length - 1].height} cm</p>
          </div>
          <div className="p-3 border rounded-lg">
            <h3 className="text-sm text-gray-600">Latest head</h3>
            <p className="text-xl font-medium">{data[data.length - 1].head} cm</p>
          </div>
        </section>

        <footer className="mt-6 text-xs text-gray-500">
          Tip: Replace the `data` array with your API or form input. If you want CSV export or realtime updates, I can add that next.
        </footer>
      </div>
    </main>
  );
}
