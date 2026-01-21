import { useNavigate } from 'react-router-dom';
import styles from './CallButton.module.css';

export function CallButton({ disabled = false }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (disabled) return;

    // TODO: 실제 전화 연결 로직 구현 (WebRTC 등)
    // 현재는 소통 화면으로 이동만 처리
    navigate('/communication');
  };

  return (
    <button
      className={`${styles.callButton} ${disabled ? styles.disabled : ''}`}
      onClick={handleClick}
      disabled={disabled}
    >
      도움 요청
    </button>
  );
}

export default CallButton;
