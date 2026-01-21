# video-stream

WebRTC 영상 스트리밍 (OpenVidu)

## 구조

```
video-stream/
  api/
    index.js          # fetchStreamToken - 토큰 발급 API
    useStreamToken.js # TanStack Query useMutation 훅
  lib/
    openviduClient.js # OpenVidu 초기화, 세션 연결/해제
  model/
    useStreamStore.js # Zustand 상태 (session, subscribers, isConnected, error)
  hooks/
    useVideoStream.js # 페이지에서 사용하는 커스텀 훅
  index.js            # public API export
```

## 사용법

```jsx
import { useVideoStream } from '@/features/video-stream';

function DashboardPage() {
  const { subscribers, isConnected, error } = useVideoStream('store_105');

  return (
    <>
      {subscribers.map((sub) => (
        <CameraCard key={sub.streamManager.stream.streamId} name={sub.name}>
          <VideoElement streamManager={sub.streamManager} />
        </CameraCard>
      ))}
    </>
  );
}
```

## 동작 방식

1. 페이지 진입 시 `useVideoStream(sessionId)` 호출
2. 토큰 발급 → OpenVidu 세션 연결
3. `streamCreated` 이벤트로 송출된 스트림 자동 구독
4. `subscribers` 배열에 `{ streamManager, name }` 형태로 저장
5. 카메라 이름은 송출 측에서 `connection.data`에 담아서 보냄

## 주의사항

- 세션은 앱 전체에서 1개만 유지 (Zustand 전역 상태)
- 페이지 이동해도 연결 유지됨 (의도된 동작)
- 브라우저 새로고침 시 재연결 필요

---

## TODO (리팩토링 고려사항)

### 1. OV 인스턴스 전역 변수 문제

**현재**: `openviduClient.js`에서 `let OV = null`로 전역 관리

**문제**: 나중에 여러 세션을 동시에 관리해야 하면 충돌 발생

**해결 방향**:
- 훅 내부에서 `useRef`로 OV 인스턴스 관리
- 또는 팩토리 함수로 인스턴스 생성/주입

### 2. useVideoStream 의존성 배열

**현재**: `connect` 함수가 `useEffect` 의존성 배열에 없음

```js
useEffect(() => {
  if (sessionId && !isConnected && !session) {
    connect();  // 의존성 누락
  }
}, [sessionId]);
```

**문제**: ESLint 경고, 예상치 못한 동작 가능성

**해결 방향**:
- `connect` 함수를 `useCallback`으로 감싸기
- 의존성 배열에 필요한 값들 명시
