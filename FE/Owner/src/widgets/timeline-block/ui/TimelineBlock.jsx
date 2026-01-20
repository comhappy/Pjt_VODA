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
      <div className="timeline-card">
        <div className="card-thumbnail">
          {/* TODO: 실제 썸네일 이미지로 교체 (22.2.2) */}
          {event.thumbnail ? (
            <img src={event.thumbnail} alt="썸네일" />
          ) : (
            <div className="thumbnail-placeholder"></div>
          )}
        </div>

        <div className="card-content">
          <div className="card-header">
            {/* TODO: 행위종류 매핑 (22.3.1) */}
            <span className="event-title">{event.title}</span>
            <span className="event-separator">|</span>
            {/* TODO: 점수 매핑 (22.3.1) */}
            <span className="event-score">점수 {event.score}</span>
          </div>
          {/* TODO: 행동요약 매핑 (22.3.1) */}
          <div className="event-path">{event.path}</div>
          {/* TODO: AI 대응방안 매핑 (22.3.1) */}
          <div className="event-ai-note">
            {event.aiResponse || '여기에는 AI가 어떻게 대응했는지 적기'}
          </div>
        </div>

        <div className="card-duration">
          <i className="fa-regular fa-clock"></i>
          {/* TODO: 발생시간 매핑 (22.3.1) */}
          <span>{event.duration}</span>
        </div>
      </div>
    </div>
  )
}

export default TimelineBlock
