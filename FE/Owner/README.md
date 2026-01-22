# Owner (점주 앱) v1.0.2

무인매장 관리 시스템 - 점주용 웹 애플리케이션


## 폴더 구조 (FSD)

```
src/
├── app/                          # 앱 초기화, 프로바이더, 라우터
│   ├── providers/
│   │   ├── QueryProvider.jsx     # TanStack Query
│   │   ├── RouterProvider.jsx    # React Router
│   │   └── index.js
│   ├── routes/
│   │   └── index.jsx
│   └── index.jsx
│
├── pages/                        # 페이지 컴포넌트
│   ├── login/                    # 10_로그인화면
│   ├── signup/                   # 11_회원가입
│   ├── store-register/           # 12_점포등록, 13_점포등록모달
│   ├── dashboard/                # 02_대시보드
│   ├── timeline/                 # 22_사건타임라인
│   ├── records/                  # 23_사건기록
│   ├── settings/                 # 24_설정
│   ├── voice-call/               # 25_음성통화화면
│   ├── cctv-detail/              # 26_CCTV상세화면
│   ├── video-viewer/             # 29_영상확인
│   ├── call-request/             # 30_고객통화요청
│   ├── alert-detection/          # 40_절도감지
│   ├── notifications/            # 60_알림
│   └── missing-person/           # 61_실종자정보조회
│
├── widgets/                      # 독립적인 UI 블록
│   ├── header/                   # 98_헤더 (알림함, 점포선택)
│   ├── sidebar/                  # 99_사이드바 (로그아웃, 소통)
│   ├── video-player/             # 영상 플레이어
│   ├── timeline-block/           # 타임라인 블록
│   └── store-modal/              # 점포등록 모달
│
├── features/                     # 사용자 액션, 비즈니스 로직
│   ├── auth/                     # 로그인, 로그아웃, 회원가입
│   │   ├── api/                  # TanStack Query
│   │   ├── model/                # Zustand
│   │   ├── ui/                   # 기능 전용 컴포넌트
│   │   └── index.js              # public API
│   │
│   │   # 이하 features 동일 구조 적용
│   │
│   ├── store/                    # 점포 CRUD
│   ├── notification/             # 알림 관리
│   ├── voice-call/               # 음성 통화 (WebRTC)
│   ├── video-stream/             # 실시간 영상 스트리밍
│   ├── event-record/             # 사건 기록 조회/저장
│   ├── ai-settings/              # AI 감시, 민감도 설정
│   └── missing-person/           # 실종자 정보 조회/신고
│
├── entities/                     # 비즈니스 엔티티
│   ├── user/                     # 점주 정보
│   ├── store/                    # 점포 정보
│   ├── event/                    # 이벤트/사건 정보
│   ├── notification/             # 알림 정보
│   ├── video/                    # 영상 정보
│   └── missing-person/           # 실종자 정보
│
└── shared/                       # 공용 유틸, UI, API
    ├── api/                      # API 클라이언트, 엔드포인트
    ├── ui/                       # 공용 UI 컴포넌트 (Button, Input, Modal 등)
    ├── lib/                      # 유틸 함수, 훅
    ├── config/                   # 환경설정, 상수
    └── assets/                   # 이미지, 폰트
```

## 주요 기능

- 로그인/회원가입/로그아웃
- 점포 등록/수정/삭제
- 실시간 CCTV 영상 모니터링
- 이상행동 감지 알림
- 사건 타임라인/기록 조회
- 고객과 음성 통화
- 실종자 정보 조회/신고
- AI 감시 설정


## WebRTC 영상 스트리밍 구조

### features/video-stream/ 구조
```
features/video-stream/
  api/
    useStreamToken.js     # 스트리밍 토큰 요청 API (TanStack Query)
  lib/
    openviduClient.js     # OpenVidu 연결 로직
  model/
    useStreamStore.js     # 연결 상태 관리 (Zustand)
  hooks/
    useVideoStream.js     # WebRTC 연결/해제 커스텀 훅
  index.js                # public API
```

### 사용 예시
```jsx
// DashboardPage.jsx
import { useVideoStream } from '@/features/video-stream';

const { stream, isConnected } = useVideoStream(cameraId);

<CameraCard name={camera.name} status={camera.status} isOnline={isConnected}>
  <video ref={videoRef} autoPlay />
</CameraCard>
```

### 역할 분리
- `shared/ui/CameraCard` - UI만 담당 (children으로 video 요소 받음)
- `features/video-stream` - WebRTC 비즈니스 로직 담당
