import './VideoControls.css';

/**
 * 비디오 컨트롤 버튼들
 * @param {boolean} isPlaying - 재생 중 여부
 * @param {function} onPlayPause - 재생/일시정지 토글
 * @param {string} currentTime - 현재 시간 (포맷된 문자열)
 * @param {string} duration - 전체 길이 (포맷된 문자열)
 * @param {boolean} isPiPActive - PIP 활성화 여부
 * @param {function} onPiPToggle - PIP 토글
 * @param {boolean} isPiPSupported - PIP 지원 여부
 */
function VideoControls({
  isPlaying,
  onPlayPause,
  currentTime,
  duration,
  isPiPActive,
  onPiPToggle,
  isPiPSupported,
}) {
  return (
    <div className="video-controls">
      {/* 재생/일시정지 버튼 */}
      <button
        className="control-btn play-pause-btn"
        onClick={onPlayPause}
        aria-label={isPlaying ? '일시정지' : '재생'}
      >
        {isPlaying ? (
          // 일시정지 아이콘
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 4H8V16H6V4ZM12 4H14V16H12V4Z"
              fill="currentColor"
            />
          </svg>
        ) : (
          // 재생 아이콘
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M5 3L16 10L5 17V3Z" fill="currentColor" />
          </svg>
        )}
      </button>

      {/* 시간 표시 */}
      <div className="time-display">
        <span className="current-time">{currentTime}</span>
        <span className="time-separator">/</span>
        <span className="total-time">{duration}</span>
      </div>

      <div className="spacer" />

      {/* PIP 버튼 */}
      {isPiPSupported && (
        <button
          className={`control-btn pip-btn ${isPiPActive ? 'active' : ''}`}
          onClick={onPiPToggle}
          aria-label="화면 속 화면"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="2"
              y="3"
              width="16"
              height="14"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <rect
              x="10"
              y="10"
              width="7"
              height="5"
              rx="1"
              fill="currentColor"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

export default VideoControls;
