# Voice Call Feature

점주-고객 간 음성 통화 기능. WebSocket + OpenVidu 기반 실시간 통화 시스템.

---

## 🏗️ 시스템 아키텍처

```
키오스크 (고객)
    ↓ WebSocket: 통화 요청
Spring Boot Server
    ├─ WebSocket STOMP: 실시간 알림 브로드캐스트
    ├─ REST API: 통화 세션 관리
    └─ OpenVidu 연동
    ↓
OpenVidu Server
    ↕ WebRTC: P2P 음성 연결
키오스크 ↔ 관리
자 앱
```

**백엔드:**
- Spring Boot: 통화 세션 관리, WebSocket 알림
- OpenVidu: WebRTC 시그널링 & 미디어 중계
- PostgreSQL: 통화 로그 저장

---

## 📂 현재 구조

```
features/voice-call/
├── model/
│   └── useCallStore.js      # Zustand 클라이언트 상태 (마이크, UI)
├── index.js                  # Public API
└── README.md                 # 본 문서
```

---

## 🎯 현재 기능

### 1. 전역 상태 관리 (Zustand)

**상태:**
- `isInCall`: 통화 중 여부
- `isMuted`: 마이크 음소거 여부
- `eventId`: 사건 ID (있으면 비디오 버튼 표시)
- `callType`: 통화 유형 (`'customer-request'` | `'theft-detection'` | `'manual'`)
- `cameraId`: 현재 보고 있는 카메라 ID

**액션:**
- `startCall({ eventId, callType, cameraId })`: 통화 시작
- `endCall()`: 통화 종료
- `toggleMute()`: 마이크 음소거 토글
- `setMuted(boolean)`: 마이크 음소거 상태 직접 설정
- `setEventId(id)`: 사건 ID 업데이트
- `setCamera(id)`: 카메라 변경

---

## 📖 사용법

### 1. 통화 시작 (고객 요청)

```jsx
import { useCallStore } from '@/features/voice-call';

function CustomerRequestModal() {
  const startCall = useCallStore((state) => state.startCall);

  const handleAccept = () => {
    startCall({
      callType: 'customer-request',
      cameraId: 'camera-1',
    });
  };

  return <button onClick={handleAccept}>통화 받기</button>;
}
```

### 2. 통화 시작 (절도 감지)

```jsx
function TheftDetectionModal({ eventId }) {
  const startCall = useCallStore((state) => state.startCall);

  const handleConnect = () => {
    startCall({
      eventId,
      callType: 'theft-detection',
      cameraId: 'camera-2',
    });
  };

  return <button onClick={handleConnect}>확인하기</button>;
}
```

### 3. 통화 컨트롤 표시 (대시보드)

```jsx
import { useCallStore } from '@/features/voice-call';
import { CallControls } from '@/widgets/call-controls';

function DashboardPage() {
  const isInCall = useCallStore((state) => state.isInCall);
  const eventId = useCallStore((state) => state.eventId);
  const endCall = useCallStore((state) => state.endCall);

  return (
    <div>
      {/* 카메라 영상 */}

      {/* 통화 중일 때만 컨트롤 표시 */}
      {isInCall && (
        <CallControls
          eventId={eventId}
          onEndCall={endCall}
          onVideoClick={() => navigate(`/video-viewer/${eventId}`)}
        />
      )}
    </div>
  );
}
```

---

## 🚀 구현 로드맵

### Phase 1: UI & 클라이언트 상태 (✅ 완료)
- Zustand로 클라이언트 상태 관리 (마이크, UI)
- CallControls UI 위젯
- DashboardPage 통합

### Phase 2: 서버 연동 (🔜 예정)

#### 2-1. 추가될 폴더 구조
```
features/voice-call/
├── model/
│   └── useCallStore.js          # 클라이언트 상태 (UI, 마이크)
├── api/
│   ├── useCallSession.js        # Query - 현재 통화 세션 조회
│   ├── useAcceptCall.js         # Mutation - 통화 수락
│   ├── useEndCall.js            # Mutation - 통화 종료
│   ├── useWebSocket.js          # WebSocket 연결 (실시간 알림)
│   └── endpoints.js             # API 엔드포인트
├── lib/
│   ├── openvidu.js              # OpenVidu 클라이언트 연동
│   └── mediaStream.js           # 미디어 스트림 관리
├── hooks/
│   ├── useVoiceCall.js          # 통화 연결 통합 훅
│   └── useSyncCallState.js     # 서버 ↔ 클라이언트 상태 동기화
└── index.js
```

#### 2-2. API 엔드포인트 (예상)

**REST API:**
```
GET  /api/call/session          # 현재 통화 세션 조회
POST /api/call/accept           # 통화 수락
POST /api/call/end              # 통화 종료
GET  /api/openvidu/token        # OpenVidu 토큰 발급
```

**WebSocket STOMP:**
```
SUBSCRIBE /topic/call-request   # 통화 요청 알림
SUBSCRIBE /topic/call-status    # 통화 상태 변경 알림
```

#### 2-3. 추가될 상태 (useCallStore.js)
```js
const useCallStore = create((set) => ({
  // 기존 클라이언트 상태
  isInCall: false,               // ← 서버 데이터와 동기화
  isMuted: false,                // ← 클라이언트 전용
  eventId: null,                 // ← 서버 데이터와 동기화
  callType: null,                // ← 서버 데이터와 동기화
  cameraId: null,

  // 추가될 OpenVidu 상태
  session: null,                 // OpenVidu Session 객체
  publisher: null,               // OpenVidu Publisher (로컬 오디오)
  subscriber: null,              // OpenVidu Subscriber (원격 오디오)
  connectionState: 'idle',       // 'idle' | 'connecting' | 'connected' | 'disconnected'

  // 추가될 액션
  setSession: (session) => set({ session }),
  setPublisher: (publisher) => set({ publisher }),
  setSubscriber: (subscriber) => set({ subscriber }),
  setConnectionState: (state) => set({ connectionState: state }),
}));
```

#### 2-4. 통화 연결 흐름 (OpenVidu)

```js
// features/voice-call/hooks/useVoiceCall.js
import { OpenVidu } from 'openvidu-browser';
import useCallStore from '../model/useCallStore';
import { useOpenViduToken } from '../api/useOpenViduToken';

export function useVoiceCall() {
  const {
    startCall,
    endCall,
    setSession,
    setPublisher,
    setSubscriber,
    setConnectionState
  } = useCallStore();

  const { mutateAsync: getToken } = useOpenViduToken();

  const connect = async ({ eventId, callType, cameraId, sessionName }) => {
    try {
      setConnectionState('connecting');

      // 1. OpenVidu 인스턴스 생성
      const OV = new OpenVidu();
      const session = OV.initSession();
      setSession(session);

      // 2. 원격 스트림 수신 리스너
      session.on('streamCreated', (event) => {
        const subscriber = session.subscribe(event.stream, undefined);
        setSubscriber(subscriber);
        setConnectionState('connected');
      });

      // 3. 토큰 발급 (Spring Boot API)
      const { token } = await getToken({ sessionName });

      // 4. 세션 연결
      await session.connect(token);

      // 5. 로컬 오디오 발행 (비디오 없이 오디오만)
      const publisher = await OV.initPublisherAsync(undefined, {
        audioSource: undefined,
        videoSource: false,  // 음성만
        publishAudio: true,
        publishVideo: false,
      });

      await session.publish(publisher);
      setPublisher(publisher);

      // 6. 통화 상태 업데이트
      startCall({ eventId, callType, cameraId });

    } catch (error) {
      console.error('[VoiceCall] 연결 실패:', error);
      setConnectionState('failed');
      throw error;
    }
  };

  const disconnect = async () => {
    const { session, publisher } = useCallStore.getState();

    try {
      // 1. Publisher 중지
      if (publisher) {
        publisher.stream.getMediaStream().getTracks().forEach((track) => {
          track.stop();
        });
      }

      // 2. 세션 연결 해제
      if (session) {
        session.disconnect();
      }

      // 3. 상태 초기화
      endCall();
      setConnectionState('idle');

    } catch (error) {
      console.error('[VoiceCall] 종료 실패:', error);
    }
  };

  return { connect, disconnect };
}
```

#### 2-5. API 연동 (TanStack Query)

**OpenVidu 토큰 발급:**
```js
// features/voice-call/api/useOpenViduToken.js
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/shared/api';

export function useOpenViduToken() {
  return useMutation({
    mutationFn: async ({ sessionName }) => {
      const response = await apiClient.get(`/api/openvidu/token`, {
        params: { sessionName },
      });
      return response.data;
    },
  });
}
```

**통화 수락:**
```js
// features/voice-call/api/useAcceptCall.js
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/shared/api';

export function useAcceptCall() {
  const { connect } = useVoiceCall();

  return useMutation({
    mutationFn: async ({ callId }) => {
      // 1. 서버에 수락 요청
      const response = await apiClient.post('/api/call/accept', { callId });
      return response.data;
    },
    onSuccess: (data) => {
      // 2. OpenVidu 연결
      connect({
        eventId: data.eventId,
        callType: 'customer-request',
        sessionName: data.sessionName,
      });
    },
  });
}
```

**WebSocket 실시간 알림:**
```js
// features/voice-call/api/useWebSocket.js
import { useEffect } from 'react';
import { Stomp } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export function useCallNotifications(onCallRequest) {
  useEffect(() => {
    const socket = new SockJS('/ws');
    const stompClient = Stomp.over(socket);

    stompClient.connect({}, () => {
      // 통화 요청 알림 구독
      stompClient.subscribe('/topic/call-request', (message) => {
        const callRequest = JSON.parse(message.body);
        onCallRequest(callRequest);
      });

      // 통화 상태 변경 구독
      stompClient.subscribe('/topic/call-status', (message) => {
        const status = JSON.parse(message.body);
        // 상태 동기화 로직
      });
    });

    return () => {
      if (stompClient.connected) {
        stompClient.disconnect();
      }
    };
  }, [onCallRequest]);
}
```

---

## 📋 체크리스트

### Phase 1: UI & 클라이언트 상태 (✅ 완료)
- [x] Zustand 클라이언트 상태 관리 (마이크, UI)
- [x] 통화 시작/종료 액션
- [x] 마이크 음소거 토글
- [x] CallControls UI 위젯 (마이크, 종료, 비디오 버튼)
- [x] DashboardPage 통합 (조건부 렌더링)
- [x] WebRTC 확장 가이드 문서 작성

### Phase 2: 서버 연동 & OpenVidu (🔜 예정)

**API 연동:**
- [ ] OpenVidu 토큰 발급 API (`GET /api/openvidu/token`)
- [ ] 통화 수락 API (`POST /api/call/accept`)
- [ ] 통화 종료 API (`POST /api/call/end`)
- [ ] 통화 세션 조회 API (`GET /api/call/session`)

**WebSocket 실시간 알림:**
- [ ] STOMP 연결 설정
- [ ] 통화 요청 알림 구독 (`/topic/call-request`)
- [ ] 통화 상태 변경 구독 (`/topic/call-status`)
- [ ] 서버 ↔ 클라이언트 상태 동기화 훅

**OpenVidu 연동:**
- [ ] openvidu-browser 라이브러리 설치
- [ ] OpenVidu Session 생성 & 연결
- [ ] Publisher 생성 (오디오만, 비디오 비활성화)
- [ ] Subscriber 구독 (상대방 오디오 수신)
- [ ] 연결 상태 관리 (connecting → connected → disconnected)
- [ ] Publisher audio 트랙 제어 (음소거)

**에러 핸들링:**
- [ ] 연결 실패 처리
- [ ] 타임아웃 처리
- [ ] 재연결 로직
- [ ] 사용자 알림 (토스트/모달)

**테스트:**
- [ ] 고객 요청 시나리오 (키오스크 → 점주)
- [ ] 절도 감지 시나리오 (알림 → 통화 → 비디오 확인)
- [ ] 마이크 음소거 기능 테스트
- [ ] 통화 종료 후 상태 초기화 확인

---

## 🔗 참고 자료

**OpenVidu:**
- [OpenVidu 공식 문서](https://docs.openvidu.io/)
- [openvidu-browser API](https://docs.openvidu.io/en/stable/api/openvidu-browser/)
- [OpenVidu React 튜토리얼](https://docs.openvidu.io/en/stable/tutorials/openvidu-react/)

**WebSocket:**
- [Spring Boot STOMP](https://spring.io/guides/gs/messaging-stomp-websocket)
- [STOMP.js](https://stomp-js.github.io/stomp-websocket/)

**상태 관리:**
- [Zustand 공식 문서](https://zustand-demo.pmnd.rs/)
- [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview)
