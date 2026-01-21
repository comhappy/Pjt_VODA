import { useState, useEffect } from 'react';
import { Header } from '@/widgets/header';
import { Sidebar } from '@/widgets/sidebar';
import { CameraTab, CameraCard } from '@/shared/ui';
import { CallControls } from '@/widgets/call-controls';
import { useCallStore } from '@/features/voice-call';
import './DashboardPage.css';

function DashboardPage() {
  const [activeTab, setActiveTab] = useState('all');

  // TODO: WebRTC 연결 시 features/voice-call/ui/CallStateManager.jsx로 분리
  // - 통화 상태 구독 로직
  // - 테스트 함수 노출
  // - CallControls 오버레이 렌더링
  // → 여러 페이지에서 재사용 가능하도록 컴포넌트화

  // 통화 상태 관리
  const isInCall = useCallStore((state) => state.isInCall);
  const eventId = useCallStore((state) => state.eventId);
  const { startCall, endCall } = useCallStore();

  // 개발 모드: 브라우저 콘솔에서 테스트 함수 노출
  useEffect(() => {
    if (import.meta.env.DEV) {
      window.testCall = {
        start: () => startCall({ callType: 'customer-request' }),
        startWithEvent: (eventId) => startCall({ eventId, callType: 'theft-detection' }),
        end: endCall,
      };
      console.log('🎯 통화 테스트 함수 사용 가능:');
      console.log('  window.testCall.start()           - 일반 통화 시작');
      console.log('  window.testCall.startWithEvent("event-123") - 사건 ID와 함께 통화 시작');
      console.log('  window.testCall.end()             - 통화 종료');
    }

    return () => {
      if (import.meta.env.DEV) {
        delete window.testCall;
      }
    };
  }, [startCall, endCall]);

  const tabs = [
    { id: 'all', label: '전체' },
    { id: 'camera1', label: '카메라 1' },
    { id: 'camera2', label: '카메라 2' },
  ];

  // TODO: 실제 카메라 데이터로 교체
  const cameras = [
    {
      id: 1,
      name: '카메라1',
      status: '정상 작동 중',
      isOnline: true,
    },
    {
      id: 2,
      name: '카메라2',
      status: '정상 작동 중',
      isOnline: true,
    },
  ];

  // 탭 필터링
  const filteredCameras = activeTab === 'all'
    ? cameras
    : cameras.filter(cam => cam.id === parseInt(activeTab.replace('camera', '')));

  return (
    <div className="dashboard-layout">
      <Header />
      <Sidebar />

      <main className="dashboard-content">
        {/* 카메라 탭 */}
        <div className="camera-tabs">
          {tabs.map((tab) => (
            <CameraTab
              key={tab.id}
              label={tab.label}
              isActive={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            />
          ))}
        </div>

        {/* 카메라 카드 목록 */}
        <div className="camera-grid">
          {filteredCameras.map((camera) => (
            <CameraCard
              key={camera.id}
              name={camera.name}
              status={camera.status}
              isOnline={camera.isOnline}
            />
          ))}
        </div>

        {/* 통화 컨트롤 (통화 중일 때만 표시) */}
        {isInCall && (
          <div className="call-controls-overlay">
            <CallControls
              eventId={eventId}
              onEndCall={endCall}
              onVideoClick={() => {
                console.log('비디오 보기:', eventId);
                // TODO: 비디오 뷰어로 이동
              }}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default DashboardPage;
