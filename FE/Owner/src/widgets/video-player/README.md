# VideoPlayer Widget

재사용 가능한 비디오 플레이어 컴포넌트 (타임포인트, PIP 지원)

---

## 📂 구조

```
widgets/video-player/
├── ui/
│   ├── VideoPlayer.jsx        # 메인 플레이어
│   ├── ProgressBar.jsx         # 재생바 + 타임포인트 마커
│   ├── VideoControls.jsx       # 재생/일시정지, PIP 버튼
│   └── *.css
├── hooks/
│   ├── useVideoControls.js     # 재생, 시크, 시간 관리
│   └── usePictureInPicture.js  # PIP 모드
└── index.js
```

---

## 🎯 주요 기능

### 1. 비디오 재생 제어
- 재생/일시정지
- 진행 상태 표시
- 시간 표시 (MM:SS)

### 2. 재생바 시크
- 재생바 클릭 → 해당 시간으로 이동
- 드래그 앤 드롭 (추후 추가 가능)

### 3. 타임포인트 마커
- 재생바에 이벤트 발생 시점 표시
- 타입별 색상 구분 (절도/입장/결제 등)
- 호버 시 라벨 표시

### 4. Picture-in-Picture (PIP)
- 브라우저 네이티브 PIP 지원
- 작은 창으로 영상 시청
- PIP 활성화 상태 표시

---

## 📖 사용법

### 기본 사용

```jsx
import { VideoPlayer } from '@/widgets/video-player';

function EventVideoPage() {
  return (
    <VideoPlayer
      src="/videos/event-12345.mp4"
      poster="/thumbnails/event-12345.jpg"
    />
  );
}
```

### 타임포인트와 함께 사용

```jsx
import { VideoPlayer } from '@/widgets/video-player';

function EventDetailPage() {
  const timePoints = [
    { time: 45, label: '고객 입장', type: 'entry' },
    { time: 120, label: '절도 의심', type: 'theft' },
    { time: 180, label: '결제 완료', type: 'payment' },
  ];

  return (
    <VideoPlayer
      src="/videos/event-12345.mp4"
      timePoints={timePoints}
    />
  );
}
```

### 타임포인트 타입별 색상

| 타입 | 색상 | 설명 |
|------|------|------|
| `theft` | 빨강 (#ef4444) | 절도 의심 |
| `entry` | 파랑 (#3b82f6) | 고객 입장 |
| `payment` | 초록 (#22c55e) | 결제 완료 |
| 기타 | 주황 (#f59e0b) | 일반 이벤트 |

---

## 🔧 Props

### VideoPlayer

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `src` | string | ✅ | - | 비디오 소스 URL |
| `timePoints` | array | ❌ | `[]` | 타임포인트 배열 |
| `poster` | string | ❌ | - | 썸네일 이미지 URL |
| `onTimePointClick` | function | ❌ | - | 타임포인트 클릭 콜백 (추후 추가) |

### TimePoint 객체 형식

```ts
{
  time: number;        // 초 단위 시간 (예: 123)
  label: string;       // 라벨 (예: '절도 의심')
  type: string;        // 타입 (예: 'theft', 'entry', 'payment')
}
```

---

## 🎨 커스터마이징

### 재생바 색상 변경

```css
/* VideoPlayer.css */
.progress-bar-fill {
  background-color: #your-color; /* 기본: #6366f1 */
}
```

### 타임포인트 마커 크기 조정

```css
/* ProgressBar.css */
.time-point-marker {
  width: 12px;  /* 기본: 10px */
  height: 12px;
}
```

---

## 📋 사용 예시 페이지

### 1. 사건 기록 페이지 (23_사건기록)
```jsx
// pages/records/RecordsPage.jsx
import { VideoPlayer } from '@/widgets/video-player';

function RecordsPage() {
  const events = useEvents();

  return (
    <div>
      {events.map((event) => (
        <VideoPlayer
          key={event.id}
          src={event.videoUrl}
          timePoints={event.timePoints}
        />
      ))}
    </div>
  );
}
```

### 2. 영상 확인 페이지 (29_영상확인)
```jsx
// pages/video-viewer/VideoViewerPage.jsx
import { VideoPlayer } from '@/widgets/video-player';

function VideoViewerPage() {
  const { eventId } = useParams();
  const { data: event } = useEvent(eventId);

  return (
    <div className="video-viewer-layout">
      <VideoPlayer
        src={event.videoUrl}
        timePoints={event.timePoints}
        poster={event.thumbnail}
      />
    </div>
  );
}
```

### 3. 통화 중 비디오 팝업
```jsx
// widgets/call-controls/ui/CallControls.jsx
import { VideoPlayer } from '@/widgets/video-player';

function CallControls({ eventId }) {
  const [showVideo, setShowVideo] = useState(false);
  const { data: event } = useEvent(eventId);

  const handleVideoClick = () => {
    setShowVideo(true);
  };

  return (
    <>
      <button onClick={handleVideoClick}>비디오 보기</button>

      {showVideo && (
        <Modal onClose={() => setShowVideo(false)}>
          <VideoPlayer
            src={event.videoUrl}
            timePoints={event.timePoints}
          />
        </Modal>
      )}
    </>
  );
}
```

---

## 🚀 향후 개선 사항

- [ ] 재생 속도 조절 (0.5x, 1x, 1.5x, 2x)
- [ ] 볼륨 조절
- [ ] 전체화면 모드
- [ ] 타임포인트 클릭 시 콜백 연동
- [ ] 자막 지원
- [ ] 드래그로 시크
- [ ] 키보드 단축키 (Space: 재생/일시정지, 방향키: 시크)

---

## 🔗 참고 자료

- [HTMLVideoElement API](https://developer.mozilla.org/en-US/docs/Web/API/HTMLVideoElement)
- [Picture-in-Picture API](https://developer.mozilla.org/en-US/docs/Web/API/Picture-in-Picture_API)
