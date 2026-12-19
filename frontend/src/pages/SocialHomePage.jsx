import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ChatNavRail from '../components/chat/ChatNavRail'
import useInfiniteFeed from '../hooks/useInfiniteFeed'
import { getAuthToken, getUserProfile } from '../lib/api'
import { getHomeFeed } from '../lib/socialApi'

function FeedCard({ post }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3">
        <div className="h-9 w-9 overflow-hidden rounded-full bg-slate-100">
          {post.authorId?.profileImage ? (
            <img src={post.authorId.profileImage} alt="avatar" className="h-full w-full object-cover" />
          ) : null}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{post.authorId?.username || post.authorId?.fullName || 'user'}</p>
          <p className="text-xs text-slate-500">{new Date(post.createdAt).toLocaleString()}</p>
        </div>
      </div>
      {post.media?.[0]?.url && (
        <img src={post.media[0].url} alt="post" className="h-[360px] w-full object-cover" loading="lazy" />
      )}
      <div className="px-4 py-3">
        <p className="text-sm text-slate-700">{post.caption}</p>
        <p className="mt-2 text-xs font-semibold text-slate-500">
          {post.likesCount} likes • {post.commentsCount} comments
        </p>
      </div>
    </article>
  )
}

function SocialHomePage() {
  const navigate = useNavigate()
  const profile = getUserProfile()
  const { items, loading, error, hasMore, loadMore } = useInfiniteFeed(getHomeFeed)

  useEffect(() => {
    if (!getAuthToken()) {
      navigate('/login', { replace: true })
      return
    }

    if (!profile?.firstName || !profile?.lastName) {
      navigate('/profile-setup', { replace: true })
    }
  }, [navigate, profile])

  return (
    <main className="h-[100dvh] overflow-hidden bg-gradient-to-br from-[#fff9f0] via-[#fcf5eb] to-[#edfdf5]">
      <section className="mx-auto grid h-full min-h-0 w-full max-w-[1500px] lg:grid-cols-[56px_1fr] lg:gap-3 lg:p-3">
        <ChatNavRail profile={profile} />
        <section className="min-h-0 overflow-y-auto rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900">Home Feed</h1>
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-brand-400 hover:text-brand-700"
            >
              Explore
            </button>
          </div>

          <div className="mx-auto max-w-xl space-y-4">
            {items.map((post) => (
              <motion.div key={post._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                <FeedCard post={post} />
              </motion.div>
            ))}

            {loading && <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Loading posts...</div>}
            {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}

            {hasMore && !loading && (
              <button
                type="button"
                onClick={loadMore}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Load more
              </button>
            )}
          </div>
        </section>
      </section>
    </main>
  )
}

export default SocialHomePage
