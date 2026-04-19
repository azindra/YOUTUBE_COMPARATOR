import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts'

/**
 * EngagementChart — views over time for both channels on one chart.
 *
 * Props:
 *   videosA: Video[]  — channel A's video list
 *   videosB: Video[]  — channel B's video list
 *   nameA: string
 *   nameB: string
 *
 * Use Copilot to implement:
 * - Transform videosA and videosB into monthly aggregated data points
 *   e.g. [{ month: "Jan 24", viewsA: 1200000, viewsB: 800000 }, ...]
 * - Sort by date ascending
 * - Align both channels on the same time axis (fill 0 for missing months)
 * - Recharts LineChart with two lines: red for A, blue for B
 * - YAxis formatted as "1.2M" / "45K" using formatters.js
 * - Dark themed: background transparent, grid lines subtle
 * - Tooltip showing both values on hover
 * - Chart title: "Views over time"
 */
export default function EngagementChart({ videosA, videosB, nameA, nameB }) {
  // TODO: implement data transformation and chart using Copilot
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={[]}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis dataKey="month" stroke="#888" />
          <YAxis stroke="#888" />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="viewsA" stroke="#ff4444" name={nameA} dot={false} />
          <Line type="monotone" dataKey="viewsB" stroke="#4488ff" name={nameB} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
