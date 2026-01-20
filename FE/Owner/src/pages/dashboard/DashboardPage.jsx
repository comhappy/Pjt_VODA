import { useState } from 'react';
import { Header } from '@/widgets/header';
import { Sidebar } from '@/widgets/sidebar';
import './DashboardPage.css';

function DashboardPage() {
  const [activeTab, setActiveTab] = useState('all');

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
      location: 'Main Entrance',
      description: 'Building A - Front',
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
            <button
              key={tab.id}
              className={`camera-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 카메라 카드 목록 */}
        <div className="camera-grid">
          {filteredCameras.map((camera) => (
            <div key={camera.id} className="camera-card">
              <div className="camera-card-header">
                <span className="camera-name">{camera.name}</span>
                <div className="camera-status">
                  <span className="status-text">{camera.status}</span>
                  <span className={`status-dot ${camera.isOnline ? 'online' : 'offline'}`} />
                </div>
              </div>

              <div className="camera-video">
                {/* TODO: 실제 영상 스트리밍으로 교체 */}
                <div className="video-placeholder">
                  <span>영상 스트리밍 영역</span>
                </div>
              </div>

              {camera.location && (
                <div className="camera-info">
                  <span className="camera-location">{camera.location}</span>
                  <span className="camera-description">{camera.description}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;
