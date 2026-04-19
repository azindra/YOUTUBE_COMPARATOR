import { useState, useEffect } from 'react'
import axios from 'axios'

/**
 * useChannel — fetches a single channel's data for preview.
 *
 * Use Copilot to implement:
 * - GET /api/channel/:channelId
 * - Debounce the fetch by 500ms so it doesn't fire on every keystroke
 * - Return { channel, loading, error }
 * - Return null channel if channelId is empty
 */
export function useChannel(channelId) {
  const [channel, setChannel] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!channelId) return
    // TODO: implement debounced fetch using Copilot
  }, [channelId])

  return { channel, loading, error }
}
