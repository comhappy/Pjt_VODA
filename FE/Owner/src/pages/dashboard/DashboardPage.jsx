import { useState } from 'react';
import { Header } from '@/widgets/header';
import { Sidebar } from '@/widgets/sidebar';
import { CameraTab, CameraCard } from '@/shared/ui';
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
      </main>
    </div>
  );
}

export default DashboardPage;
