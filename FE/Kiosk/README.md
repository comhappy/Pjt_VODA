# Kiosk (고객용 앱) v1.0.0

무인매장 관리 시스템 - 키오스크 애플리케이션

## 폴더 구조 (FSD)

```
src/
├── app/                          # 앱 초기화, 프로바이더, 라우터
│   ├── providers/
│   │   ├── RouterProvider.jsx
│   │   └── index.js
│   ├── routes/
│   │   └── index.jsx
│   └── index.jsx
│
├── pages/                        # 페이지 컴포넌트
|   |-- kiosk-main/               # 키오스크 메인화면
│   ├── communication/            # 51_소통화면
│   ├── product-scan/             # 52_물건조회화면
│   └── product-mismatch/         # 53_물건불일치
│
├── widgets/                      # 독립적인 UI 블록
│   ├── cart/                     # 장바구니 위젯
│   ├── product-input/            # 상품 입력 (바코드 대체)
│   ├── camera-preview/           # 카메라 미리보기
│   └── call-button/              # 점주 호출 버튼
│
├── features/                     # 사용자 액션, 비즈니스 로직
│   ├── voice-call/               # 점주와 음성 통화 (WebRTC)
│   ├── cart/                     # 장바구니 수량 수정, 삭제
│   ├── product-scan/             # 상품 입력/조회
│   └── mismatch-alert/           # 상품 불일치 안내
│
├── entities/                     # 비즈니스 엔티티
│   ├── product/                  # 상품 정보
│   └── cart-item/                # 장바구니 아이템
│
└── shared/                       # 공용 유틸, UI, API
    ├── api/                      # API 클라이언트, 엔드포인트
    ├── ui/                       # 공용 UI 컴포넌트 (Button, Input 등)
    ├── lib/                      # 유틸 함수, 훅
    ├── config/                   # 환경설정, 상수
    └── assets/                   # 이미지, 폰트
```

## 주요 기능

- 점주와 실시간 음성 소통
- 스피커 음성 안내 (점주/AI)
- 상품 입력 (바코드 대체)
- 장바구니 수량 수정/삭제
- 카메라로 담은 물건 확인
- 상품 불일치 안내
