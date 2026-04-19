/**
 * InsightCard — AI-generated insight panel for one channel.
 *
 * Props:
 *   channelName: string
 *   insight: {
 *     strengths: string[],
 *     weaknesses: string[],
 *     suggestions: string[]
 *   }
 *   accentColor: string
 *
 * Use Copilot to implement:
 * - Card with three sections separated by dividers:
 *     ✓ What you're doing better (green checkmark bullets)
 *     ✗ Where competitor has the edge (red X bullets)
 *     → 3 things to do next (arrow bullets, bold numbered)
 * - Channel name as card header with accent color left border
 * - Each bullet point on its own line, 14px, good line height
 * - "Suggestions" section has slightly highlighted background
 *   to draw the eye — these are the actionable items
 */
export default function InsightCard({ channelName, insight, accentColor }) {
  if (!insight) return null;
  return (
    <div style={{
      background: '#1a1a1a',
      borderRadius: 12,
      borderLeft: `6px solid ${accentColor}`,
      padding: 24,
      marginBottom: 24,
      minWidth: 260,
      boxShadow: '0 2px 8px #0002',
      color: '#fff',
    }}>
      <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 18 }}>{channelName}</div>

      {/* Strengths */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ color: '#4caf50', fontWeight: 600, marginBottom: 8 }}>✓ What you're doing better</div>
        {insight.strengths && insight.strengths.length > 0 ? (
          insight.strengths.map((s, i) => (
            <div key={i} style={{ fontSize: 14, lineHeight: 1.7, marginLeft: 8 }}>✓ <span style={{ color: '#ccc' }}>{s}</span></div>
          ))
        ) : <div style={{ color: '#888', fontSize: 14, marginLeft: 8 }}>No strengths detected</div>}
      </div>

      <div style={{ borderTop: '1px solid #222', margin: '12px 0' }} />

      {/* Weaknesses */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ color: '#ff4444', fontWeight: 600, marginBottom: 8 }}>✗ Where competitor has the edge</div>
        {insight.weaknesses && insight.weaknesses.length > 0 ? (
          insight.weaknesses.map((w, i) => (
            <div key={i} style={{ fontSize: 14, lineHeight: 1.7, marginLeft: 8 }}>✗ <span style={{ color: '#ccc' }}>{w}</span></div>
          ))
        ) : <div style={{ color: '#888', fontSize: 14, marginLeft: 8 }}>No weaknesses detected</div>}
      </div>

      <div style={{ borderTop: '1px solid #222', margin: '12px 0' }} />

      {/* Suggestions */}
      <div style={{ background: 'rgba(240,192,64,0.10)', borderRadius: 8, padding: '14px 12px 10px 12px', marginTop: 8 }}>
        <div style={{ color: '#f0c040', fontWeight: 600, marginBottom: 8 }}>→ 3 things to do next</div>
        {insight.suggestions && insight.suggestions.length > 0 ? (
          insight.suggestions.map((s, i) => (
            <div key={i} style={{ fontSize: 14, lineHeight: 1.7, marginLeft: 8 }}>
              <span style={{ fontWeight: 700, color: '#f0c040', marginRight: 6 }}>{i + 1}.</span> <span style={{ color: '#ccc' }}>{s}</span>
            </div>
          ))
        ) : <div style={{ color: '#888', fontSize: 14, marginLeft: 8 }}>No suggestions available</div>}
      </div>
    </div>
  );
}
