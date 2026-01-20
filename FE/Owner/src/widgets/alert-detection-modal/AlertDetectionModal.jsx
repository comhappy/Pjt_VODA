import './AlertDetectionModal.css'

function AlertDetectionModal({ isOpen, onConfirm, onLater }) {
  if (!isOpen) return null

  return (
    <div className="alert-detection-overlay">
      <div className="alert-detection-modal">
        <div className="alert-detection-content">
          <div className="alert-detection-icon">
            <i className="fa-solid fa-exclamation"></i>
          </div>
          <p className="alert-detection-message">절도 의심행동이 감지되었습니다.</p>
        </div>

        <div className="alert-detection-actions">
          <button
            className="alert-detection-btn alert-detection-btn-later"
            onClick={onLater}
          >
            나중에
          </button>
          <button
            className="alert-detection-btn alert-detection-btn-confirm"
            onClick={onConfirm}
          >
            확인하기
          </button>
        </div>
      </div>
    </div>
  )
}

export default AlertDetectionModal
