import { useState, useEffect, useRef } from 'react'

function StoreSelector() {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef(null)

  // TODO: 선택된 점포 데이터 연동 필요
  const selectedStore = '홍대점' // 데이터 연동 시 교체

  // TODO: 점포 목록 데이터 연동 필요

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
    <div className="store-selector" ref={ref}>
      <button className="store-selector-btn" onClick={() => setIsOpen(!isOpen)}>
        {/* TODO: 선택된 점포명 데이터 */}
        <span>{selectedStore}</span>
        <i className="fa-solid fa-angle-down dropdown-arrow"></i>
      </button>

      {isOpen && (
        <div className="store-dropdown">
          {/* TODO: 점포 목록 데이터 - 아래는 UI 구조 예시 */}
          <div className="store-dropdown-item" onClick={() => setIsOpen(false)}>
            홍대점
          </div>
          <div className="store-dropdown-item" onClick={() => setIsOpen(false)}>
            강남점
          </div>
          <div className="store-dropdown-item" onClick={() => setIsOpen(false)}>
            신촌점
          </div>
        </div>
      )}
    </div>
  )
}

export default StoreSelector
