import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { EXAMPLE_PAIRS, CHANNEL_A_COLOR, CHANNEL_B_COLOR } from '../utils/constants'

export default function Home() {
  const [channelA, setChannelA] = useState('')
  const [channelB, setChannelB] = useState('')
  const navigate = useNavigate()

  const handleCompare = () => {
    if (!channelA || !channelB) return
    navigate('/result', { state: { channelA, channelB } })
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>YouTube Comparator</h1>
      <p style={{ color: '#888', marginBottom: 40, fontSize: 16 }}>Compare any two YouTube channels with AI-powered insights</p>

      <div style={{ display: 'flex', gap: 16, alignItems: 'center', width: '100%', maxWidth: 800, marginBottom: 24 }}>
        <input
          value={channelA}
          onChange={e => setChannelA(e.target.value)}
          placeholder="Channel A URL e.g. @MrBeast"
          style={{ flex: 1, padding: '12px 16px', borderRadius: 8, border: `2px solid ${CHANNEL_A_COLOR}`, background: '#1a1a1a', color: '#fff', fontSize: 15 }}
        />
        <span style={{ fontWeight: 700, fontSize: 20, color: '#555' }}>VS</span>
        <input
          value={channelB}
          onChange={e => setChannelB(e.target.value)}
          placeholder="Channel B URL e.g. @MarkRober"
          style={{ flex: 1, padding: '12px 16px', borderRadius: 8, border: `2px solid ${CHANNEL_B_COLOR}`, background: '#1a1a1a', color: '#fff', fontSize: 15 }}
        />
      </div>

      <button
        onClick={handleCompare}
        disabled={!channelA || !channelB}
        style={{ padding: '14px 48px', borderRadius: 8, background: channelA && channelB ? '#fff' : '#333', color: channelA && channelB ? '#000' : '#666', fontWeight: 700, fontSize: 16, border: 'none', cursor: channelA && channelB ? 'pointer' : 'not-allowed', marginBottom: 40 }}
      >
        Compare Channels
      </button>

      <div>
        <p style={{ color: '#555', fontSize: 13, marginBottom: 12, textAlign: 'center' }}>Try an example</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {EXAMPLE_PAIRS.map(pair => (
            <button
              key={pair.label}
              onClick={() => { setChannelA(pair.a); setChannelB(pair.b) }}
              style={{ padding: '6px 14px', borderRadius: 20, border: '1px solid #333', background: 'transparent', color: '#888', fontSize: 13, cursor: 'pointer' }}
            >
              {pair.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}