import styles from './MismatchModal.module.css';
import modalImage from '@/assets/KioskModal.png';

export function MismatchModal({
  isOpen,
  onClose,
  onProceedPayment,
  // TODO: AI 분석 데이터 연동하여 누락 상품 정보 받아오기
  mismatchedProduct = { name: '월드콘', quantity: 1 } // 예시 데이터
}) {
  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <img
          src={modalImage}
          alt="장바구니 불일치 안내"
          className={styles.image}
        />

        <h2 className={styles.title}>
          {mismatchedProduct.name} 상품 {mismatchedProduct.quantity}개 빼먹지 않으셨나요?
        </h2>

        <p className={styles.subtitle}>
          상품 목록과 장바구니 다시 한번 확인해 주세요!
        </p>

        <div className={styles.buttonGroup}>
          <button
            className={styles.proceedButton}
            onClick={onProceedPayment}
          >
            결제 진행
          </button>
          <button
            className={styles.confirmButton}
            onClick={onClose}
          >
            확인하기
          </button>
        </div>
      </div>
    </div>
  );
}