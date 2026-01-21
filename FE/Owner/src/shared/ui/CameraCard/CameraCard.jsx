import './CameraCard.css';

function CameraCard({ name, status, isOnline, children }) {
  return (
    <div className="camera-card">
      <div className="camera-card-header">
        <span className="camera-card-name">{name}</span>
        <div className="camera-card-status">
          <span className="camera-card-status-text">{status}</span>
          <span className={`camera-card-status-dot ${isOnline ? 'online' : 'offline'}`} />
        </div>
      </div>

      <div className="camera-card-video">
        {children || (
          <div className="camera-card-placeholder">
            <span>영상 스트리밍 영역</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default CameraCard;
