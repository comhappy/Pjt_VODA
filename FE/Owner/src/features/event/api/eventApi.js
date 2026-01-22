import api from '@/shared/api/client'

/**
 * 사건 유형별 통계 조회
 * GET /stores/{storeId}/events/stats
 */
export const getEventStats = async (storeId, { startDate, endDate } = {}) => {
  const params = {}
  if (startDate) params.startDate = startDate
  if (endDate) params.endDate = endDate

  const response = await api.get(`/stores/${storeId}/events/stats`, { params })
  return response.data.data
}

/**
 * 사건 타임라인/기록 조회
 * GET /stores/{storeId}/events
 */
export const getEventList = async (storeId, { type, startDate, endDate, lastEventId, size = 10 } = {}) => {
  const params = { size }
  if (type && type !== 'ALL') params.type = type
  if (startDate) params.startDate = startDate
  if (endDate) params.endDate = endDate
  if (lastEventId) params.lastEventId = lastEventId

  const response = await api.get(`/stores/${storeId}/events`, { params })
  return response.data.data
}
