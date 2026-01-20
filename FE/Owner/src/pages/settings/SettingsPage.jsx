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
                {/* 점포 관리 섹션 */}
                <section className="settings-section">
                  <div className="section-header">
                    <h2 className="section-title">점포 관리</h2>
                  </div>
                  <div className="store-cards">
                    {/* TODO: 점포 카드 리스트 */}
                  </div>
                </section>

                {/* 서비스 설정 섹션 */}
                <section className="settings-section">
                  <div className="section-header">
                    <h2 className="section-title">서비스 설정</h2>
                  </div>
                  <div className="service-settings">
                    {/* TODO: 인사 메시지, AI 민감도, 알림 토글 */}
                  </div>
                </section>

                {/* 수정하기 버튼 */}
                <div className="settings-actions">
                  <button className="btn-save">수정하기</button>
                </div>
              </div>
            )}

            {activeTab === 'camera' && (
              <div className="tab-panel">
                {/* 카메라 관리 섹션 */}
                <section className="settings-section">
                  <div className="camera-tabs">
                    {/* TODO: 카메라 탭 리스트 */}
                  </div>
                  <div className="camera-content">
                    {/* TODO: 카메라 상세 정보 및 미리보기 */}
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default SettingsPage;
