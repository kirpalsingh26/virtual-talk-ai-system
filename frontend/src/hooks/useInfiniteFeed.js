import { useEffect, useState } from 'react'

export default function useInfiniteFeed(fetcher) {
  const [items, setItems] = useState([])
  const [cursor, setCursor] = useState(null)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState('')

  const loadMore = async () => {
    if (loading || !hasMore) return
    try {
      setLoading(true)
      setError('')
      const data = await fetcher(cursor)
      const list = data?.posts || []

      setItems((prev) => [...prev, ...list])
      setCursor(data?.nextCursor || null)
      setHasMore(Boolean(data?.nextCursor))
    } catch (fetchError) {
      setError(fetchError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (items.length === 0) {
      loadMore()
    }
  }, [])

  return {
    items,
    loading,
    error,
    hasMore,
    loadMore,
  }
}
