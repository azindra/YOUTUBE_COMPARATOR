/**
 * WinnerBadge — the bold AI verdict card shown at the top of results.
 *
 * Props:
 *   insights: {
 *     verdict: string,
 *     winner_engagement: "channel_a" | "channel_b" | "tie",
 *     winner_consistency: "channel_a" | "channel_b" | "tie",
 *     winner_growth: "channel_a" | "channel_b" | "tie"
 *   }
 *   nameA: string  — Channel A's display name
 *   nameB: string  — Channel B's display name
 *
 * Use Copilot to implement:
 * - Full-width card with a subtle gradient border
 * - Three mini "winner chips" in a row:
 *     Engagement: [winner name]
 *     Consistency: [winner name]
 *     Growth: [winner name]
 * - The verdict paragraph below the chips
 * - Each chip uses the winner's accent color (A = red, B = blue)
 * - "tie" chips get a neutral yellow color
 */
export default function WinnerBadge({ insights, nameA, nameB }) {
  if (!insights) return null;

  const winnerLabel = (winner) => {
    if (winner === 'channel_a') return nameA;
    if (winner === 'channel_b') return nameB;
    return 'Tie';
  };
  const winnerColor = (winner) => {
    if (winner === 'channel_a') return '#ff4444';
    if (winner === 'channel_b') return '#4488ff';
    return '#f0c040';
  };

  const chips = [
    { label: 'Engagement', winner: insights.winner_engagement },
    { label: 'Consistency', winner: insights.winner_consistency },
    { label: 'Growth', winner: insights.winner_growth },
  ];

  return (
    <div style={{
      background: '#1a1a1a',
      borderRadius: 16,
      border: '3px solid',
      borderImage: 'linear-gradient(90deg, #ff4444, #4488ff, #f0c040) 1',
      padding: 32,
      marginBottom: 32,
      boxShadow: '0 2px 12px #0003',
      maxWidth: 900,
      margin: '0 auto 32px',
    }}>
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 18 }}>
        {chips.map((chip, i) => (
          <div key={chip.label} style={{
            background: winnerColor(chip.winner),
            color: chip.winner === 'tie' ? '#222' : '#fff',
            borderRadius: 18,
            padding: '7px 22px',
            fontWeight: 700,
            fontSize: 15,
            boxShadow: '0 1px 4px #0002',
            letterSpacing: 0.2,
            display: 'flex',
            alignItems: 'center',
            minWidth: 120,
            justifyContent: 'center',
          }}>
            <span style={{ marginRight: 8 }}>{chip.label}:</span> {winnerLabel(chip.winner)}
          </div>
        ))}
      </div>
      <div style={{ color: '#fff', fontSize: 18, textAlign: 'center', lineHeight: 1.7, marginTop: 10 }}>
        {insights.verdict}
      </div>
    </div>
  );
}

