import { useNavigate } from 'react-router-dom';
import KioskLogo from '../../assets/KioskLogo.png';
import KioskMain from '../../assets/KioskMain.png';
import { CallButton } from '../../widgets/call-button';
import styles from './KioskMainPage.module.css';

export function KioskMainPage() {
  const navigate = useNavigate();

  const handleSelfCheckout = () => {
    navigate('/product-scan');
  };

  // TODO: 방해금지 모드 상태 관리 (나중에 구현)
  // const [isDoNotDisturbMode, setIsDoNotDisturbMode] = useState(false);

  return (
    <div className={styles.container}>
      {/* 로고 영역 */}
      <div className={styles.logoSection}>
        <img src={KioskLogo} alt="경수네 아이스크림" className={styles.logo} />
      </div>

      {/* 이용 안내 이미지 */}
      <div className={styles.guideSection}>
        <img src={KioskMain} alt="이용 안내" className={styles.guideImage} />
      </div>

      {/* 버튼 영역 */}
      <div className={styles.buttonSection}>
        {/* 셀프 결제 버튼 */}
        <button className={styles.selfCheckoutButton} onClick={handleSelfCheckout}>
          셀프 결제
        </button>

        {/* 도움 요청 버튼 + 말풍선 */}
        <div className={styles.helpRow}>
          <CallButton
            // TODO: 방해금지 모드일 때 disabled={isDoNotDisturbMode}
          />
          <div className={styles.speechBubble}>
            {/* TODO: 방해금지 모드일 때 멘트 변경 */}
            <span>버튼을 누르면 사장님과 연결됩니다.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default KioskMainPage;
