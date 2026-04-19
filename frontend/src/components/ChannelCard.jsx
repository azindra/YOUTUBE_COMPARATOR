/**
 * ChannelCard — displays a single channel's summary.
 *
 * Props:
 *   channel: {
 *     name: string,
 *     handle: string,
 *     thumbnail_url: string,
 *     subscriber_count: number,
 *     total_views: number,
 *     video_count: number,
 *     joined_date: string
 *   }
 *   label: "Channel A" | "Channel B"
 *   accentColor: string  — hex color for left border accent
 *
 * Use Copilot to implement:
 * - Card with rounded corners, dark surface background
 * - Left colored border using accentColor prop
 * - Channel thumbnail as circular avatar (48px)
 * - Channel name (bold, 18px) + @handle below (muted, 14px)
 * - Four stat chips in a 2x2 grid:
 *     Subscribers | Total Views
 *     Videos      | Joined
 * - Format large numbers: 1200000 → "1.2M", 45000 → "45K"
 * - "label" badge (e.g. "Channel A") top right corner
 */
export default function ChannelCard({ channel, label, accentColor }) {
  if (!channel) return null;
  // Lazy import to avoid circular deps if any
  const formatCount = n => {
    if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    return n?.toString() || '';
  };

  return (
    <div style={{
      background: '#1a1a1a',
      borderRadius: 12,
      borderLeft: `6px solid ${accentColor}`,
      padding: 24,
      position: 'relative',
      minWidth: 260,
      boxShadow: '0 2px 8px #0002',
      marginBottom: 16
    }}>
      {/* Label badge */}
      <span style={{
        position: 'absolute',
        top: 16,
        right: 16,
        background: accentColor,
        color: '#fff',
        borderRadius: 12,
        padding: '2px 12px',
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: 0.5
      }}>{label}</span>

      {/* Avatar and name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
        <img src={channel.thumbnail_url} alt="avatar" style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${accentColor}` }} />
        <div>
          <div style={{ fontWeight: 700, fontSize: 18, color: '#fff' }}>{channel.name}</div>
          <div style={{ color: '#aaa', fontSize: 14 }}>{channel.handle}</div>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div style={chipStyle}><span style={chipLabel}>Subscribers</span><br /><span style={chipValue}>{formatCount(channel.subscriber_count)}</span></div>
        <div style={chipStyle}><span style={chipLabel}>Total Views</span><br /><span style={chipValue}>{formatCount(channel.total_views)}</span></div>
        <div style={chipStyle}><span style={chipLabel}>Videos</span><br /><span style={chipValue}>{formatCount(channel.video_count)}</span></div>
        <div style={chipStyle}><span style={chipLabel}>Joined</span><br /><span style={chipValue}>{channel.joined_date?.slice(0, 4)}</span></div>
      </div>
    </div>
  );
}

const chipStyle = {
  background: '#111',
  borderRadius: 8,
  padding: '10px 0',
  textAlign: 'center',
  color: '#fff',
  fontSize: 13,
  marginBottom: 4,
  fontWeight: 500
};
const chipLabel = {
  color: '#888',
  fontSize: 11,
  fontWeight: 400
};
const chipValue = {
  color: '#fff',
  fontSize: 15,
  fontWeight: 700
};

