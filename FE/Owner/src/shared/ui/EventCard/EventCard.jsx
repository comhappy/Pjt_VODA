import './EventCard.css'

function EventCard({ event, showDate = false }) {
  return (
    <div className="event-card">
      <div className="event-card-thumbnail">
        {/* TODO: 실제 썸네일 이미지로 교체 (22.2.2) */}
        {event.thumbnail ? (
          <img src={event.thumbnail} alt="썸네일" />
        ) : (
          <div className="event-card-thumbnail-placeholder"></div>
        )}
      </div>

      <div className="event-card-content">
        <div className="event-card-header">
          {/* TODO: 행위종류 매핑 (22.3.1) */}
          <span className="event-card-title">{event.title}</span>
          <span className="event-card-separator">|</span>
          {/* TODO: 점수 매핑 (22.3.1) */}
          <span className="event-card-score">점수 {event.score}</span>
        </div>
        {/* TODO: 행동요약 매핑 (22.3.1) */}
        <div className="event-card-path">{event.path}</div>
        {/* TODO: AI 대응방안 매핑 (22.3.1) */}
        <div className="event-card-ai-note">
          {event.aiResponse || '여기에는 AI가 어떻게 대응했는지 적기'}
        </div>
        {/* 사건기록 페이지에서 사용할 날짜 표시 */}
        {showDate && event.date && (
          <div className="event-card-date">{event.date}</div>
        )}
      </div>

      <div className="event-card-duration">
        <i className="fa-regular fa-clock"></i>
        {/* TODO: 발생시간 매핑 (22.3.1) */}
        <span>{event.duration}</span>
      </div>
    </div>
  )
}

export default EventCard
