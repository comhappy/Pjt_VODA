import { useMemo, useState } from 'react'
import Header from '@/widgets/header/ui/Header'
import Sidebar from '@/widgets/sidebar/ui/Sidebar'
import { EventCard, FilterButtons } from '@/shared/ui'
import './RecordsPage.css'

function RecordsPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  // TODO: API 연동 후 사건 기록 데이터로 대체
  const records = [
    {
      id: 1,
      type: 'theft',
      title: '절도 의심',
      score: 98,
      path: '입구 → 1번 진열대 → 2번 진열대 → 1번 진열대',
      duration: '45분',
      date: '2026. 1. 3',
      aiResponse: '여기에는 AI가 어떻게 대응했는지 적기',
      thumbnail: null,
    },
    {
      id: 2,
      type: 'theft',
      title: '절도 의심',
      score: 50,
      path: '입구 → 1번 진열대 → 2번 진열대 → 1번 진열대',
      duration: '45분',
      date: '2026. 1. 3',
      aiResponse: '여기에는 AI가 어떻게 대응했는지 적기',
      thumbnail: null,
    },
    {
      id: 3,
      type: 'normal',
      title: '일반',
      score: 20,
      path: '입구 → 1번 진열대 → 2번 진열대 → 1번 진열대',
      duration: '45분',
      date: '2026. 1. 3',
      aiResponse: '여기에는 AI가 어떻게 대응했는지 적기',
      thumbnail: null,
    },
    {
      id: 4,
      type: 'longstay',
      title: '장기거주',
      score: 98,
      path: '창고 → 3번 진열대 → 포장존 → 계산대',
      duration: '1시간 20분',
      date: '2026. 1. 3',
      aiResponse: '여기에는 AI가 어떻게 대응했는지 적기',
      thumbnail: null,
    },
  ]

  const filters = useMemo(() => ([
    { id: 'all', label: '전체', count: records.length },
    { id: 'theft', label: '절도 의심', count: records.filter(record => record.type === 'theft').length },
    { id: 'longstay', label: '장기거주', count: records.filter(record => record.type === 'longstay').length },
    { id: 'normal', label: '일반', count: records.filter(record => record.type === 'normal').length },
  ]), [records])

  const filteredRecords = activeFilter === 'all'
    ? records
    : records.filter(record => record.type === activeFilter)

  return (
    <div className="records-page">
      <Header />
      <Sidebar />

      <main className="records-content">
        <div className="records-controls">
          <FilterButtons
            filters={filters}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />

          {/* TODO: 날짜/기간 선택 UI 로직 연결 */}
          <button type="button" className="records-date-range">
            <i className="fa-regular fa-calendar"></i>
            2025. 12. 15 ~ 2026. 1. 3
          </button>
        </div>

        <div className="records-list">
          {filteredRecords.map((record) => (
            <EventCard key={record.id} event={record} showDate />
          ))}
        </div>
      </main>
    </div>
  )
}

export default RecordsPage
