import { useState } from 'react';
import Header from '@/widgets/header/ui/Header';
import Sidebar from '@/widgets/sidebar/ui/Sidebar';
import './SettingsPage.css';

function SettingsPage() {
  const [activeTab, setActiveTab] = useState('store');

  const tabs = [
    { id: 'store', label: '일반' },
    { id: 'camera', label: '카메라' },
  ];

  return (
    <div className="settings-page">
      <Header />
      <Sidebar />

      <main className="settings-content">
        <div className="settings-container">
          {/* 서브 탭 네비게이션 */}
          <nav className="settings-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* 탭 컨텐츠 */}
          <div className="settings-tab-content">
            {activeTab === 'store' && (
              <div className="tab-panel">
                {/* TODO: 점포 관리 + 서비스 설정 컨텐츠 */}
                <p>일반 설정 (점포 관리 + 서비스 설정)</p>
              </div>
            )}

            {activeTab === 'camera' && (
              <div className="tab-panel">
                {/* TODO: 카메라 관리 컨텐츠 */}
                <p>카메라 관리</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default SettingsPage;
