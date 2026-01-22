import { create } from 'zustand'

// 오늘 날짜 (YYYY-MM-DD)
const getToday = () => {
  const today = new Date()
  return today.toISOString().split('T')[0]
}

export const useEventFilterStore = create((set) => ({
  // 필터 상태
  activeFilter: 'all',

  // 날짜 상태 (Timeline은 오늘 고정, Records는 범위 선택)
  startDate: getToday(),
  endDate: getToday(),

  // 액션
  setActiveFilter: (filter) => set({ activeFilter: filter }),

  setDateRange: (startDate, endDate) => set({ startDate, endDate }),

  resetToToday: () => {
    const today = getToday()
    set({ startDate: today, endDate: today })
  },
}))
