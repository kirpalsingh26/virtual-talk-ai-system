import { apiAuthedRequest } from './api'

export async function getHomeFeed(cursor) {
  const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''
  return apiAuthedRequest(`/feed/home${query}`)
}

export async function getExploreFeed(cursor) {
  const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''
  return apiAuthedRequest(`/feed/explore${query}`)
}

export async function getNotifications(cursor) {
  const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''
  return apiAuthedRequest(`/notifications${query}`)
}

export async function searchUsersAndPosts(query) {
  const q = encodeURIComponent(query)
  const [users, posts] = await Promise.all([
    apiAuthedRequest(`/search/users?q=${q}`),
    apiAuthedRequest(`/search/posts?q=${q}`),
  ])

  return {
    users: users.users || [],
    posts: posts.posts || [],
  }
}
