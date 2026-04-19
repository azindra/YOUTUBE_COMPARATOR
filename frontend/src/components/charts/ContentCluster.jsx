import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts'

/**
 * ContentCluster — grouped bar chart of top topics for both channels.
 *
 * Props:
 *   metricsA: { top_topics: string[] }
 *   metricsB: { top_topics: string[] }
 *   nameA: string
 *   nameB: string
 *
 * Use Copilot to implement:
 * - Combine top_topics from both channels into a unified topic list
 * - For each topic, count how many videos each channel has on it
 * - Build data array: [{ topic: "tutorial", countA: 12, countB: 4 }, ...]
 * - Horizontal BarChart (layout="vertical") — topics on Y axis
 * - Two bars per topic: red for A, blue for B
 * - Show top 8 topics max (sorted by total count desc)
 * - Chart title: "Content topic breakdown"
 * - Dark themed, same styling as EngagementChart
 */
export default function ContentCluster({ metricsA, metricsB, nameA, nameB }) {
  // TODO: implement using Copilot
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart layout="vertical" data={[]}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis type="number" stroke="#888" />
          <YAxis type="category" dataKey="topic" stroke="#888" width={80} />
          <Tooltip />
          <Legend />
          <Bar dataKey="countA" fill="#ff4444" name={nameA} />
          <Bar dataKey="countB" fill="#4488ff" name={nameB} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
