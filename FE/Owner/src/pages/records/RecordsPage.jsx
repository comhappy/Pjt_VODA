import { useMemo, useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import Header from '@/widgets/header/ui/Header'
import Sidebar from '@/widgets/sidebar/ui/Sidebar'
import { EventCard, FilterButtons } from '@/shared/ui'
import './RecordsPage.css'

function RecordsPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [dateRange, setDateRange] = useState([null, null])
  const [startDate, endDate] = dateRange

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
      dateISO: '2026-01-03',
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
      dateISO: '2026-01-03',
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
      date: '2026. 1. 2',
      dateISO: '2026-01-02',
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
      date: '2026. 1. 2',
      dateISO: '2026-01-02',
      aiResponse: '여기에는 AI가 어떻게 대응했는지 적기',
      thumbnail: null,
    },
  ]

  const filteredByDate = useMemo(() => {
    if (!startDate && !endDate) {
      return records
    }

    const start = startDate ? new Date(startDate) : null
    const end = endDate ? new Date(endDate) : null
    if (end) {
      end.setHours(23, 59, 59, 999)
    }

    return records.filter((record) => {
      if (!record.dateISO) {
        return true
      }

      const recordDate = new Date(`${record.dateISO}T00:00:00`)
      if (start && recordDate < start) return false
      if (end && recordDate > end) return false
      return true
    })
  }, [endDate, records, startDate])

  const filters = useMemo(() => ([
    { id: 'all', label: '전체', count: filteredByDate.length },
    {
      id: 'theft',
      label: '절도 의심',
      count: filteredByDate.filter(record => record.type === 'theft').length,
    },
    {
      id: 'mismatch',
      label: '미결제 의심',
      count: filteredByDate.filter(record => record.type === 'mismatch').length,
    },
    {
      id: 'longstay',
      label: '장기체류',
      count: filteredByDate.filter(record => record.type === 'longstay').length,
    },
    {
      id: 'normal',
      label: '일반',
      count: filteredByDate.filter(record => record.type === 'normal').length,
    },
  ]), [filteredByDate])

  const filteredRecords = useMemo(() => (
    activeFilter === 'all'
      ? filteredByDate
      : filteredByDate.filter(record => record.type === activeFilter)
  ), [activeFilter, filteredByDate])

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

          <div className="records-date-range">
            {/* TODO: Replace with API-driven default date range */}
            <DatePicker
              selectsRange
              startDate={startDate}
              endDate={endDate}
              onChange={(range) => setDateRange(range)}
              dateFormat="yyyy. M. d"
              placeholderText="날짜 선택"
              className="records-date-picker-input"
              calendarClassName="records-date-picker-calendar"
              popperClassName="records-date-picker-popper"
              showPopperArrow={false}
            />
          </div>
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
