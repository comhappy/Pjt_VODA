import Header from '@/widgets/header/ui/Header'
import Sidebar from '@/widgets/sidebar/ui/Sidebar'
import { TimelineBlock } from '@/widgets/timeline-block'
import './TimelinePage.css'

function TimelinePage() {
  // TODO: API에서 타임라인 데이터 받아오기
  const filters = [
    { id: 'all', label: '전체', count: 200, active: true },
    { id: 'theft', label: '절도 의심', count: 2, active: false },
    { id: 'longstay', label: '장기거주', count: 3, active: false },
    { id: 'normal', label: '일반', count: 195, active: false },
  ]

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
      type: 'normal',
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
      title: '절도 의심',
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
      type: 'missing',
      title: '실종자',
      score: 85,
      path: '입구 → 2번 진열대 → 휴게공간',
      duration: '30분',
      thumbnail: null,
    },
  ]

  return (
    <div className="timeline-page">
      <Header />
      <Sidebar />

      <main className="timeline-content">
        <div className="timeline-filters">
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`filter-btn ${filter.active ? 'active' : ''}`}
            >
              {filter.label} <span className="filter-count">{filter.count}</span>
            </button>
          ))}
        </div>

        <div className="timeline-date">2026.01.15</div>

        <div className="timeline-list">
          {timelineEvents.map((event) => (
            <TimelineBlock key={event.id} event={event} />
          ))}
        </div>
      </main>
    </div>
  )
}

export default TimelinePage
