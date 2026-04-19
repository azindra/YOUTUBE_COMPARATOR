import { useState, useEffect } from 'react'
import axios from 'axios'

export function useComparison(channelA, channelB) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchComparison = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await axios.post('/api/compare', {
        channel_a_url: channelA,
        channel_b_url: channelB
      })
      setData(res.data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to compare channels')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (channelA && channelB) fetchComparison()
  }, [channelA, channelB])

  return { data, loading, error, refetch: fetchComparison }
}