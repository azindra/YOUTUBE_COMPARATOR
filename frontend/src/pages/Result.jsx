import { useLocation, useNavigate } from 'react-router-dom'
import { useComparison } from '../hooks/useComparison'

export default function Result() {
  const location = useLocation()
  const navigate = useNavigate()
  const { channelA, channelB } = location.state || {}

  const { data, loading, error } = useComparison(channelA, channelB)

  if (!channelA || !channelB) {
    navigate('/')
    return null
  }

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <div style={{ width: 48, height: 48, border: '4px solid #333', borderTop: '4px solid #fff', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <p style={{ color: '#888' }}>Analyzing channels...</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <p style={{ color: '#ff4444', fontSize: 18 }}>Something went wrong</p>
        <p style={{ color: '#888' }}>{error}</p>
        <button onClick={() => navigate('/')} style={{ padding: '10px 24px', borderRadius: 8, background: '#fff', color: '#000', fontWeight: 600, border: 'none', cursor: 'pointer' }}>
          Try Again
        </button>
      </div>
    )
  }

  if (!data) return null

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700 }}>Comparison Results</h1>
        <button onClick={() => navigate('/')} style={{ padding: '8px 20px', borderRadius: 8, border: '1px solid #333', background: 'transparent', color: '#fff', cursor: 'pointer' }}>
          New Comparison
        </button>
      </div>

      <div style={{ background: '#1a1a1a', borderRadius: 12, padding: 24, marginBottom: 24 }}>
        <p style={{ color: '#888', fontSize: 13, marginBottom: 8 }}>AI Verdict</p>
        <p style={{ fontSize: 16, lineHeight: 1.7 }}>{data.ai_insights?.verdict}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        {[
          { channel: data.channel_a, name: data.channel_a?.name, color: '#ff4444', label: 'Channel A' },
          { channel: data.channel_b, name: data.channel_b?.name, color: '#4488ff', label: 'Channel B' }
        ].map(({ channel, color, label }) => (
          <div key={label} style={{ background: '#1a1a1a', borderRadius: 12, padding: 24, borderLeft: `4px solid ${color}` }}>
            <p style={{ color: '#888', fontSize: 12, marginBottom: 8 }}>{label}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <img src={channel?.thumbnail_url} alt="" style={{ width: 48, height: 48, borderRadius: '50%' }} />
              <div>
                <p style={{ fontWeight: 700, fontSize: 18 }}>{channel?.name}</p>
                <p style={{ color: '#888', fontSize: 13 }}>{channel?.handle}</p>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { label: 'Subscribers', value: channel?.subscriber_count?.toLocaleString() },
                { label: 'Total Views', value: channel?.total_views?.toLocaleString() },
                { label: 'Videos', value: channel?.video_count },
                { label: 'Joined', value: channel?.joined_date?.slice(0, 4) }
              ].map(stat => (
                <div key={stat.label} style={{ background: '#111', borderRadius: 8, padding: 12 }}>
                  <p style={{ color: '#888', fontSize: 11, marginBottom: 4 }}>{stat.label}</p>
                  <p style={{ fontWeight: 600, fontSize: 15 }}>{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: '#1a1a1a', borderRadius: 12, padding: 24, marginBottom: 24 }}>
        <p style={{ fontWeight: 600, marginBottom: 16 }}>Metrics Comparison</p>
        {[
          { label: 'Avg Engagement Rate', a: data.metrics_a?.avg_engagement_rate?.toFixed(2) + '%', b: data.metrics_b?.avg_engagement_rate?.toFixed(2) + '%', winner: data.ai_insights?.winner_engagement },
          { label: 'Avg Views per Video', a: data.metrics_a?.avg_views_per_video?.toLocaleString(), b: data.metrics_b?.avg_views_per_video?.toLocaleString(), winner: 'tie' },
          { label: 'Uploads per Week', a: data.metrics_a?.upload_frequency_per_week?.toFixed(1), b: data.metrics_b?.upload_frequency_per_week?.toFixed(1), winner: data.ai_insights?.winner_consistency },
          { label: 'Best Posting Day', a: data.metrics_a?.best_posting_day, b: data.metrics_b?.best_posting_day, winner: 'tie' },
          { label: 'Channel Health Score', a: data.metrics_a?.channel_health_score?.toFixed(1), b: data.metrics_b?.channel_health_score?.toFixed(1), winner: 'tie' },
        ].map(row => (
          <div key={row.label} style={{ display: 'grid', gridTemplateColumns: '1fr 200px 1fr', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #222' }}>
            <p style={{ textAlign: 'right', fontWeight: row.winner === 'channel_a' ? 600 : 400, color: row.winner === 'channel_a' ? '#4caf50' : '#fff', paddingRight: 16 }}>{row.a}</p>
            <p style={{ textAlign: 'center', color: '#555', fontSize: 13 }}>{row.label}</p>
            <p style={{ textAlign: 'left', fontWeight: row.winner === 'channel_b' ? 600 : 400, color: row.winner === 'channel_b' ? '#4caf50' : '#fff', paddingLeft: 16 }}>{row.b}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {[
          { insight: data.ai_insights?.channel_a, name: data.channel_a?.name, color: '#ff4444' },
          { insight: data.ai_insights?.channel_b, name: data.channel_b?.name, color: '#4488ff' }
        ].map(({ insight, name, color }) => (
          <div key={name} style={{ background: '#1a1a1a', borderRadius: 12, padding: 24, borderLeft: `4px solid ${color}` }}>
            <p style={{ fontWeight: 600, marginBottom: 16 }}>{name}</p>
            <p style={{ color: '#4caf50', fontSize: 12, marginBottom: 8 }}>STRENGTHS</p>
            {insight?.strengths?.map((s, i) => <p key={i} style={{ fontSize: 13, color: '#ccc', marginBottom: 6 }}>✓ {s}</p>)}
            <p style={{ color: '#ff4444', fontSize: 12, margin: '16px 0 8px' }}>WEAKNESSES</p>
            {insight?.weaknesses?.map((w, i) => <p key={i} style={{ fontSize: 13, color: '#ccc', marginBottom: 6 }}>✗ {w}</p>)}
            <p style={{ color: '#f0c040', fontSize: 12, margin: '16px 0 8px' }}>SUGGESTIONS</p>
            {insight?.suggestions?.map((s, i) => <p key={i} style={{ fontSize: 13, color: '#ccc', marginBottom: 6 }}>→ {s}</p>)}
          </div>
        ))}
      </div>
    </div>
  )
}