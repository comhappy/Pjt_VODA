import { useState, useEffect, useRef } from 'react'
import NotificationDropdown from './NotificationDropdown'

function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef(null)

  // TODO: 실제 미확인 알림 수 데이터 연동 필요
  const unreadCount = 3 // 데이터 연동 시 교체

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  return (
    <div className="notification-bell" ref={ref} onClick={() => setIsOpen(!isOpen)}>
      <i className="fa-solid fa-bell bell-icon"></i>
      {unreadCount > 0 && (
        <span className="notification-badge">
          {/* TODO: 미확인 알림 수 데이터 */}
          {unreadCount}
        </span>
      )}
      {isOpen && <NotificationDropdown onClose={() => setIsOpen(false)} />}
    </div>
  )
}

export default NotificationBell
