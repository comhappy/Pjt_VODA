import './CameraTab.css';

function CameraTab({ label, isActive, onClick }) {
  return (
    <button
      className={`camera-tab-btn ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default CameraTab;
