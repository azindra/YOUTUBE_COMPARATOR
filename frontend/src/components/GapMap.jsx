/**
 * GapMap — shows topics one channel covers that the other doesn't.
 *
 * Props:
 *   gaps: Array<{
 *     topic: string,
 *     found_in: "channel_a" | "channel_b",
 *     avg_views: number
 *   }>
 *   nameA: string
 *   nameB: string
 *
 * Use Copilot to implement:
 * - Section title: "Content Gap Map"
 * - Subtitle: "Topics your competitor covers that you don't"
 * - Two-column layout — one column per channel
 * - Each column lists topics the OTHER channel is missing
 *   (i.e. channel A column shows topics only channel B has → opportunity for A)
 * - Each topic shown as a pill with avg_views formatted (e.g. "142K views")
 * - Pills sorted by avg_views descending
 * - Pill color: channel A column = red tint, channel B = blue tint
 * - Empty state: "No significant gaps found" if gaps array is empty
 */
export default function GapMap({ gaps, nameA, nameB }) {
  // Helper to format views
  const formatViews = n => {
    if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M views';
    if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K views';
    return n + ' views';
  };

  if (!gaps || gaps.length === 0) {
    return (
      <div style={{ background: '#1a1a1a', borderRadius: 12, padding: 32, textAlign: 'center', color: '#888', marginBottom: 32 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Content Gap Map</h2>
        <p style={{ marginBottom: 16 }}>Topics your competitor covers that you don't</p>
        <div style={{ color: '#555', fontSize: 15 }}>No significant gaps found</div>
      </div>
    );
  }

  // Split gaps by found_in
  const gapsA = gaps.filter(g => g.found_in === 'channel_b').sort((a, b) => b.avg_views - a.avg_views);
  const gapsB = gaps.filter(g => g.found_in === 'channel_a').sort((a, b) => b.avg_views - a.avg_views);

  return (
    <div style={{ background: '#1a1a1a', borderRadius: 12, padding: 32, marginBottom: 32 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Content Gap Map</h2>
      <p style={{ color: '#888', marginBottom: 24 }}>Topics your competitor covers that you don't</p>
      <div style={{ display: 'flex', gap: 32, justifyContent: 'center' }}>
        {/* Channel A column (opportunities for A) */}
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{ fontWeight: 600, color: '#ff4444', marginBottom: 10, fontSize: 15 }}>{nameA} Opportunities</div>
          {gapsA.length === 0 ? <div style={{ color: '#555', fontSize: 14 }}>None</div> : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {gapsA.map(gap => (
                <span key={gap.topic} style={{
                  background: 'rgba(255,68,68,0.12)',
                  color: '#ff4444',
                  borderRadius: 16,
                  padding: '6px 14px',
                  fontSize: 13,
                  fontWeight: 500,
                  border: '1px solid #ff4444',
                  marginBottom: 4
                }}>
                  {gap.topic} <span style={{ color: '#888', marginLeft: 6 }}>{formatViews(gap.avg_views)}</span>
                </span>
              ))}
            </div>
          )}
        </div>
        {/* Channel B column (opportunities for B) */}
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{ fontWeight: 600, color: '#4488ff', marginBottom: 10, fontSize: 15 }}>{nameB} Opportunities</div>
          {gapsB.length === 0 ? <div style={{ color: '#555', fontSize: 14 }}>None</div> : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {gapsB.map(gap => (
                <span key={gap.topic} style={{
                  background: 'rgba(68,136,255,0.12)',
                  color: '#4488ff',
                  borderRadius: 16,
                  padding: '6px 14px',
                  fontSize: 13,
                  fontWeight: 500,
                  border: '1px solid #4488ff',
                  marginBottom: 4
                }}>
                  {gap.topic} <span style={{ color: '#888', marginLeft: 6 }}>{formatViews(gap.avg_views)}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
