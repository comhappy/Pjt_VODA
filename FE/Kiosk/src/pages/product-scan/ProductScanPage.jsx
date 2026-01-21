import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CallButton } from '../../widgets/call-button';
import styles from './ProductScanPage.module.css';

export function ProductScanPage() {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState('');
  const [cartItems, setCartItems] = useState([]);

  // TODO: 관리자와 대화중 상태 (RTC 연동 후 구현)
  const [isConnectedToAdmin, setIsConnectedToAdmin] = useState(false);

  // 장바구니에 상품 추가
  const handleAddItem = () => {
    if (!inputValue.trim()) return;

    // 이미 있는 상품인지 확인
    const existingIndex = cartItems.findIndex(
      (item) => item.name === inputValue.trim()
    );

    if (existingIndex !== -1) {
      // 기존 상품 수량 증가
      const newItems = [...cartItems];
      newItems[existingIndex].quantity += 1;
      setCartItems(newItems);
    } else {
      // 새 상품 추가
      // TODO: API에서 상품 정보 조회 (상품 번호 -> 명칭, 가격, 이미지)
      setCartItems([
        ...cartItems,
        {
          id: Date.now(),
          name: inputValue.trim(),
          quantity: 1,
          // TODO: 실제 상품 이미지 URL
          image: null,
        },
      ]);
    }

    setInputValue('');
  };

  // Enter 키로 추가
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddItem();
    }
  };

  // 수량 증가
  const handleIncrease = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // 수량 감소
  const handleDecrease = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // 상품 삭제
  const handleDelete = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // 뒤로가기
  const handleBack = () => {
    navigate('/');
  };

  // 결제하기
  const handlePayment = () => {
    // TODO: 물건 일치/불일치 로직 구현
    // - 일치 시: 결제완료 페이지(54)로 이동
    // - 불일치 시: 물건불일치 페이지(53)로 이동
    console.log('결제하기 클릭 - 일치/불일치 로직 구현 필요');
  };

  return (
    <div className={styles.container}>
      {/* 관리자와 대화중 표시 */}
      {/* TODO: RTC 연동 후 isConnectedToAdmin 상태에 따라 표시 */}
      {isConnectedToAdmin && (
        <div className={styles.adminCallStatus}>
          <span className={styles.soundIcon}>🔊</span>
          <span>관리자와 대화 중입니다....</span>
        </div>
      )}

      <div className={styles.header}>
        <button className={styles.backButton} onClick={handleBack}>
          뒤로가기
        </button>
      </div>

      <div className={styles.mainContent}>
        {/* 왼쪽: 카메라 영역 */}
        <div className={styles.cameraSection}>
          <div className={styles.cameraPlaceholder}>
            {/* TODO: AI 카메라 실시간 탐지 화면 출력 (52.1.1) */}
            <span className={styles.placeholderText}>
              카메라 영역
              <br />
              (AI 카메라 연동 예정)
            </span>
          </div>
        </div>

        {/* 오른쪽: 장바구니 영역 */}
        <div className={styles.cartWrapper}>
          {/* 입력 영역 - 장바구니 위 별도 공간 */}
          <div className={styles.inputArea}>
            <input
              type="text"
              className={styles.input}
              placeholder="상품명 입력"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button className={styles.addButton} onClick={handleAddItem}>
              추가
            </button>
          </div>

          {/* 장바구니 목록 */}
          <div className={styles.cartSection}>
            <div className={styles.cartHeader}>장바구니</div>
            <div className={styles.cartList}>
              {cartItems.length === 0 ? (
                <div className={styles.emptyCart}>장바구니가 비어있습니다</div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className={styles.cartItem}>
                    <div className={styles.itemImage}>
                      {item.image ? (
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <div className={styles.noImage}></div>
                      )}
                    </div>
                    <div className={styles.itemName}>{item.name}</div>
                    <div className={styles.quantityControl}>
                      <button
                        className={styles.quantityBtn}
                        onClick={() => handleDecrease(item.id)}
                      >
                        −
                      </button>
                      <span className={styles.quantity}>{item.quantity}</span>
                      <button
                        className={styles.quantityBtn}
                        onClick={() => handleIncrease(item.id)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className={styles.deleteBtn}
                      onClick={() => handleDelete(item.id)}
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 하단 버튼 영역 */}
      <div className={styles.buttonSection}>
        <CallButton />
        <button className={styles.paymentButton} onClick={handlePayment}>
          결제하기
        </button>
      </div>
    </div>
  );
}
