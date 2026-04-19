/**
 * StatRow — one row comparing a single metric between two channels.
 *
 * Props:
 *   label: string           — metric name e.g. "Avg Engagement Rate"
 *   valueA: string | number — channel A's value
 *   valueB: string | number — channel B's value
 *   winner: "a" | "b" | "tie"
 *   unit?: string           — optional suffix e.g. "%" or "/ week"
 *
 * Use Copilot to implement:
 * - Three-column layout: valueA | label (center) | valueB
 * - Winning side value gets green text + subtle green background pill
 * - Losing side gets muted gray text
 * - "tie" → both values get neutral styling
 * - Thin bottom border separator between rows
 * - valueA right-aligned, valueB left-aligned, label centered
 */
export default function StatRow({ label, valueA, valueB, winner, unit = '' }) {
  const pillStyle = {
    background: 'rgba(76,175,80,0.12)',
    color: '#4caf50',
    borderRadius: 16,
    padding: '2px 12px',
    fontWeight: 700,
    fontSize: 15,
    display: 'inline-block',
  };
  const mutedStyle = {
    color: '#888',
    fontWeight: 500,
    fontSize: 15,
  };
  const neutralStyle = {
    color: '#fff',
    fontWeight: 600,
    fontSize: 15,
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 200px 1fr',
      alignItems: 'center',
      padding: '12px 0',
      borderBottom: '1px solid #222',
    }}>
      {/* Value A */}
      <div style={{ textAlign: 'right', paddingRight: 16 }}>
        {winner === 'a' ? (
          <span style={pillStyle}>{valueA}{unit}</span>
        ) : winner === 'tie' ? (
          <span style={neutralStyle}>{valueA}{unit}</span>
        ) : (
          <span style={mutedStyle}>{valueA}{unit}</span>
        )}
      </div>
      {/* Label */}
      <div style={{ textAlign: 'center', color: '#bbb', fontSize: 14 }}>{label}</div>
      {/* Value B */}
      <div style={{ textAlign: 'left', paddingLeft: 16 }}>
        {winner === 'b' ? (
          <span style={pillStyle}>{valueB}{unit}</span>
        ) : winner === 'tie' ? (
          <span style={neutralStyle}>{valueB}{unit}</span>
        ) : (
          <span style={mutedStyle}>{valueB}{unit}</span>
        )}
      </div>
    </div>
  );
}
