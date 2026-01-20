import { useState } from 'react'
import Header from '@/widgets/header/ui/Header'
import Sidebar from '@/widgets/sidebar/ui/Sidebar'
import { TimelineBlock } from '@/widgets/timeline-block'
import './TimelinePage.css'

function TimelinePage() {
  const [activeFilter, setActiveFilter] = useState('all')

  // TODO: API에서 이벤트 데이터 받아오기
  const timelineEvents = [
    {
      id: 1,
      time: '10:30',
      type: 'theft',
      title: '절도 의심',
      score: 98,
      path: '입구 → 1번 진열대 → 2번 진열대 → 1번 진열대',
      duration: '45분',
      thumbnail: null,
    },
    {
      id: 2,
      time: '11:30',
      type: 'theft',
      title: '절도 의심',
      score: 50,
      path: '입구 → 1번 진열대 → 2번 진열대 → 1번 진열대',
      duration: '45분',
      thumbnail: null,
    },
    {
      id: 3,
      time: '12:30',
      type: 'normal',
      title: '일반',
      score: 20,
      path: '입구 → 1번 진열대 → 2번 진열대 → 1번 진열대',
      duration: '45분',
      thumbnail: null,
    },
    {
      id: 4,
      time: '14:15',
      type: 'longstay',
      title: '장기거주',
      score: 65,
      path: '입구 → 3번 진열대 → 계산대 앞',
      duration: '1시간 20분',
      thumbnail: null,
    },
    {
      id: 5,
      time: '15:45',
      type: 'longstay',
      title: '장기거주',
      score: 85,
      path: '입구 → 2번 진열대 → 휴게공간',
      duration: '30분',
      thumbnail: null,
    },
  ]

  // 필터 목록 (카운트는 실제 데이터 기반으로 계산)
  const filters = [
    { id: 'all', label: '전체', count: timelineEvents.length },
    { id: 'theft', label: '절도 의심', count: timelineEvents.filter(e => e.type === 'theft').length },
    { id: 'longstay', label: '장기거주', count: timelineEvents.filter(e => e.type === 'longstay').length },
    { id: 'normal', label: '일반', count: timelineEvents.filter(e => e.type === 'normal').length },
  ]

  // 필터링된 이벤트
  const filteredEvents = activeFilter === 'all'
    ? timelineEvents
    : timelineEvents.filter(event => event.type === activeFilter)

  return (
    <div className="timeline-page">
      <Header />
      <Sidebar />

      <main className="timeline-content">
        <div className="timeline-filters">
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label} <span className="filter-count">{filter.count}</span>
            </button>
          ))}
        </div>

        <div className="timeline-date">2026.01.15</div>

        <div className="timeline-list">
          {filteredEvents.map((event) => (
            <TimelineBlock key={event.id} event={event} />
          ))}
        </div>
      </main>
    </div>
  )
}

export default TimelinePage
