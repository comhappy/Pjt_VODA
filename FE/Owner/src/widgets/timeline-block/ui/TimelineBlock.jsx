import { EventCard } from '@/shared/ui'
import './TimelineBlock.css'

function TimelineBlock({ event }) {
  const getTimeIndicatorClass = (score) => {
    if (score >= 80) return 'danger'
    if (score >= 40) return 'warning'
    return 'normal'
  }

  return (
    <div className="timeline-item">
      <div className="timeline-time-section">
        <span
          className={`time-indicator ${getTimeIndicatorClass(event.score)}`}
        ></span>
        <span className="time-text">{event.time}</span>
      </div>

      {/* TODO: 사건 클릭 시 영상확인 페이지(/video-viewer)로 이동 */}
      <EventCard event={event} />
    </div>
  )
}

export default TimelineBlock
