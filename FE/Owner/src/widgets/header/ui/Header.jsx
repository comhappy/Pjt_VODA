import NotificationBell from './NotificationBell'
import StoreSelector from './StoreSelector'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        {/* TODO: 로고 이미지 넣어야 함  */}
        <span className="logo-icon"></span>
        <span className="logo-text">VODA</span>
      </div>

      <div className="header-right">
        <NotificationBell />
        <StoreSelector />
      </div>
    </header>
  )
}

export default Header
