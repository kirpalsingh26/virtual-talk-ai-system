import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ChatNavRail from '../components/chat/ChatNavRail'
import useDebounce from '../hooks/useDebounce'
import useInfiniteFeed from '../hooks/useInfiniteFeed'
import { getAuthToken, getUserProfile } from '../lib/api'
import { getExploreFeed, searchUsersAndPosts } from '../lib/socialApi'

function ExplorePage() {
  const navigate = useNavigate()
  const profile = getUserProfile()
  const { items, hasMore, loading, loadMore } = useInfiniteFeed(getExploreFeed)
  const [search, setSearch] = useState('')
  const [results, setResults] = useState({ users: [], posts: [] })
  const [searchLoading, setSearchLoading] = useState(false)
  const debouncedQuery = useDebounce(search, 350)

  useEffect(() => {
    if (!getAuthToken()) {
      navigate('/login', { replace: true })
      return
    }

    if (!profile?.firstName || !profile?.lastName) {
      navigate('/profile-setup', { replace: true })
    }
  }, [navigate, profile])

  useEffect(() => {
    let isMounted = true

    async function runSearch() {
      if (!debouncedQuery.trim()) {
        if (isMounted) setResults({ users: [], posts: [] })
        return
      }

      try {
        setSearchLoading(true)
        const data = await searchUsersAndPosts(debouncedQuery)
        if (isMounted) setResults(data)
      } finally {
        if (isMounted) setSearchLoading(false)
      }
    }

    runSearch()
    return () => {
      isMounted = false
    }
  }, [debouncedQuery])

  return (
    <main className="h-[100dvh] overflow-hidden bg-gradient-to-br from-[#fff9f0] via-[#fcf5eb] to-[#edfdf5]">
      <section className="mx-auto grid h-full min-h-0 w-full max-w-[1500px] lg:grid-cols-[56px_1fr] lg:gap-3 lg:p-3">
        <ChatNavRail profile={profile} />
        <section className="min-h-0 overflow-y-auto rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur">
          <h1 className="text-2xl font-bold text-slate-900">Explore</h1>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users or #tags"
            className="mt-3 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-500"
          />

          {(searchLoading || results.users.length > 0 || results.posts.length > 0) && (
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Search results</p>
              {searchLoading && <p className="mt-2 text-sm text-slate-500">Searching...</p>}
              {results.users.map((user) => (
                <p key={user._id} className="mt-1 text-sm text-slate-700">@{user.username} · {user.fullName}</p>
              ))}
            </div>
          )}

          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {items.map((post) => (
              <button
                type="button"
                key={post._id}
                className="aspect-square overflow-hidden rounded-xl border border-slate-200"
              >
                {post.media?.[0]?.url && (
                  <img src={post.media[0].url} alt="explore" className="h-full w-full object-cover" loading="lazy" />
                )}
              </button>
            ))}
          </div>

          {hasMore && !loading && (
            <button
              type="button"
              onClick={loadMore}
              className="mt-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Load more
            </button>
          )}
        </section>
      </section>
    </main>
  )
}

export default ExplorePage
