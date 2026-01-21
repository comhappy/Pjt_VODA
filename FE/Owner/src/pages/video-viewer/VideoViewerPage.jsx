import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Header } from '@/widgets/header';
import { Sidebar } from '@/widgets/sidebar';
import { CameraTab } from '@/shared/ui';
// TODO: video-player import 경로 수정 필요 (현재 ff/video-player)
// import { VideoPlayer } from '@/widgets/video-player';
import './VideoViewerPage.css';

function VideoViewerPage() {
  const { eventId } = useParams();
  const [activeCamera, setActiveCamera] = useState('camera1');

  // TODO: API로 이벤트 데이터 가져오기
  const eventData = {
    id: eventId || 'event-123',
    type: 'theft', // 'theft' | 'entry' | 'longstay'
    duration: '5분',
    timestamp: '2025.12.24 10:30',
    aiSummary: '고객이 과자 상품 진열대에서 감초를 주머니에 넣은 것으로 의심이 됩니다',
    cameras: [
      {
        id: 'camera1',
        name: '카메라1',
        location: 'Main Entrance',
        description: 'Building A - Front',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        timePoints: [
          { time: 15, label: '진열대 접근', type: 'entry' },
          { time: 30, label: '절도 의심', type: 'theft' },
          { time: 45, label: '퇴장', type: 'entry' },
        ],
      },
      {
        id: 'camera2',
        name: '카메라2',
        location: 'Main Entrance',
        description: 'Building A - Front',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        timePoints: [
          { time: 20, label: '절도 의심', type: 'theft' },
        ],
      },
    ],
  };

  const currentCamera = eventData.cameras.find((cam) => cam.id === activeCamera);

  // 이벤트 타입별 색상
  const getEventColor = (type) => {
    switch (type) {
      case 'theft':
        return '#ef4444';
      case 'entry':
        return '#3b82f6';
      case 'longstay':
        return '#f59e0b';
      default:
        return '#6b7280';
    }
  };

  // 이벤트 타입별 라벨
  const getEventLabel = (type) => {
    switch (type) {
      case 'theft':
        return '절도';
      case 'entry':
        return '입장';
      case 'longstay':
        return '장기거주';
      default:
        return '이벤트';
    }
  };

  const handleDownload = () => {
    // TODO: 실제 영상 다운로드 구현
    console.log('영상 다운로드:', currentCamera?.videoUrl);
    alert('영상 다운로드 기능은 API 연동 후 구현됩니다.');
  };

  return (
    <div className="video-viewer-page">
      <Header />
      <Sidebar />

      <main className="video-viewer-content">
        {/* 이벤트 정보 카드 */}
        <div className="event-info-card">
          <div className="event-header">
            <div className="event-meta">
              <span
                className="event-badge"
                style={{ backgroundColor: getEventColor(eventData.type) }}
              >
                {getEventLabel(eventData.type)}
              </span>
              <span className="event-duration">⏱ {eventData.duration}</span>
              <span className="event-timestamp">📅 {eventData.timestamp}</span>
            </div>
            <button className="btn-payment" disabled>
              결제 내역
            </button>
          </div>

          <div className="event-summary">
            <p>{eventData.aiSummary}</p>
          </div>

          {/* 카메라 탭 */}
          <div className="camera-tabs">
            <button
              className={`camera-tab ${activeCamera === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCamera('all')}
            >
              전체
            </button>
            {eventData.cameras.map((camera) => (
              <CameraTab
                key={camera.id}
                label={camera.name}
                isActive={activeCamera === camera.id}
                onClick={() => setActiveCamera(camera.id)}
              />
            ))}
          </div>
        </div>

        {/* 비디오 플레이어 영역 */}
        <div className="video-section">
          {activeCamera === 'all' ? (
            // 전체 카메라 표시
            <div className="video-grid">
              {eventData.cameras.map((camera) => (
                <div key={camera.id} className="video-container">
                  <div className="video-header">
                    <div className="video-info">
                      <span className="video-title">📹 {camera.location}</span>
                      <span className="video-description">{camera.description}</span>
                    </div>
                    <div className="video-badges">
                      <span className="badge-live">Live 🟢</span>
                      <span className="badge-ai">AI 3 🔴</span>
                    </div>
                  </div>

                  {/* TODO: VideoPlayer 컴포넌트 통합 */}
                  <div className="video-placeholder">
                    <p>VideoPlayer 위젯</p>
                    <p className="video-url">{camera.videoUrl}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // 선택된 카메라만 표시
            currentCamera && (
              <div className="video-container single">
                <div className="video-header">
                  <div className="video-info">
                    <span className="video-title">📹 {currentCamera.location}</span>
                    <span className="video-description">{currentCamera.description}</span>
                  </div>
                  <div className="video-badges">
                    <span className="badge-live">Live 🟢</span>
                    <span className="badge-ai">AI 3 🔴</span>
                  </div>
                </div>

                {/* TODO: VideoPlayer 컴포넌트 통합 */}
                <div className="video-placeholder">
                  <p>VideoPlayer 위젯</p>
                  <p className="video-url">{currentCamera.videoUrl}</p>
                </div>

                {/* 다운로드 버튼 */}
                <div className="video-actions">
                  <button className="btn-download" onClick={handleDownload}>
                    📥 영상 다운로드
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </main>
    </div>
  );
}

export default VideoViewerPage;
