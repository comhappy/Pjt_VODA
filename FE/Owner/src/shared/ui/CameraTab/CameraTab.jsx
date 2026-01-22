import './CameraTab.css';

function CameraTab({ label, isActive, onClick, showEditButton, onEditClick }) {
  const handleEditClick = (e) => {
    e.stopPropagation(); // 버튼 클릭이 탭 클릭으로 전파되지 않도록
    onEditClick?.();
  };

  return (
    <button
      className={`camera-tab-btn ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <span className="camera-tab-label">{label}</span>
      {showEditButton && (
        <button
          className="camera-tab-edit-btn"
          onClick={handleEditClick}
          aria-label="카메라 이름 수정"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.586 1.586a2 2 0 0 1 2.828 2.828l-8 8a2 2 0 0 1-.828.586l-2.586.758.758-2.586a2 2 0 0 1 .586-.828l8-8Z"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9.5 2.5 11.5 4.5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </button>
  );
}

export default CameraTab;
