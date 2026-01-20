function NotificationDropdown({ onClose }) {
  // TODO: 실제 알림 데이터로 교체 필요 (API 연동)
  const notifications = [
    {
      id: 1,
      time: '13:30',
      message: '절도가 의심되는 이벤트가 발생했습니다.',
      date: '1월 15일',
    },
    {
      id: 2,
      time: '12:30',
      message: '절도가 의심되는 이벤트가 발생했습니다.',
      date: '1월 15일',
    },
    {
      id: 3,
      time: '13:30',
      message: '절도가 의심되는 이벤트가 발생했습니다.',
      date: '1월 15일',
    },
  ]

  return (
    <div className="notification-modal" onClick={(e) => e.stopPropagation()}>
        {/* 헤더 */}
        <div className="notification-modal-header">
          <span className="notification-modal-title">알림</span>
          <button className="notification-close-btn" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* 알림삭제 버튼 */}
        <div className="notification-action-bar">
          {/* TODO: 알림 삭제 로직 구현 필요 */}
          <button className="notification-delete-all-btn">알림삭제</button>
        </div>

        {/* 알림 목록 */}
        <div className="notification-list">
          {/* TODO: 실제 데이터 연동 시 notifications를 API 데이터로 교체 */}
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="notification-item"
            >
              <span className="notification-time">{notification.time}</span>
              <span className="notification-message">{notification.message}</span>
              <span className="notification-date">{notification.date}</span>
            </div>
          ))}

          {/* 알림 없을 때 */}
          {notifications.length === 0 && (
            <div className="notification-empty">알림이 없습니다</div>
          )}
        </div>
    </div>
  )
}

export default NotificationDropdown
