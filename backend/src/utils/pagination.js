export function getPagination(query = {}, defaultLimit = 15, maxLimit = 50) {
  const rawLimit = Number(query.limit || defaultLimit)
  const limit = Number.isFinite(rawLimit)
    ? Math.max(1, Math.min(rawLimit, maxLimit))
    : defaultLimit

  const cursor = query.cursor ? new Date(query.cursor) : null
  return { limit, cursor }
}
