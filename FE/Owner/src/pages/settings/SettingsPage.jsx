import { useState } from 'react';
import Header from '@/widgets/header/ui/Header';
import Sidebar from '@/widgets/sidebar/ui/Sidebar';
import {
  StoreCard,
  MessageInput,
  ToggleSwitch,
  TimeSelector,
  CameraNameEditModal,
} from '@/features/settings';
import { CameraTab, CameraCard } from '@/shared/ui';
import './SettingsPage.css';

function SettingsPage() {
  const [activeTab, setActiveTab] = useState('store');

  // 점포 목록 (임시 데이터 - 나중에 API 연동)
  const [stores, setStores] = useState([
    { id: 1, name: '강남점', address: '강남구 테헤란로 123' },
    { id: 2, name: '홍대점', address: '마포구 홍익로 456' },
  ]);

  // 메시지 설정
  const [greeting, setGreeting] = useState('어서오세요 고객님!');
  const [suspiciousMessage, setSuspiciousMessage] = useState('');
  const [longStayMessage, setLongStayMessage] = useState('');

  // 토글 설정
  const [isCallEnabled, setIsCallEnabled] = useState(true);
  const [isAlarmEnabled, setIsAlarmEnabled] = useState(true);

  // 시간 설정
  const [callStartTime, setCallStartTime] = useState('21:00');
  const [callEndTime, setCallEndTime] = useState('07:00');

  // 카메라 설정
  const [activeCameraTab, setActiveCameraTab] = useState(1);
  const [cameras, setCameras] = useState([
    { id: 1, name: '카메라 1', status: '정상 작동 중', isOnline: true },
    { id: 2, name: '카메라 2', status: '정상 작동 중', isOnline: true },
  ]);

  // 카메라 이름 변경 모달
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCameraId, setEditingCameraId] = useState(null);

  const tabs = [
    { id: 'store', label: '일반' },
    { id: 'camera', label: '카메라' },
  ];

  const handleDeleteStore = (storeId) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      setStores(stores.filter((store) => store.id !== storeId));
    }
  };

  const handleSave = () => {
    // TODO: API 연동
    console.log('저장:', {
      stores,
      greeting,
      suspiciousMessage,
      longStayMessage,
      isCallEnabled,
      isAlarmEnabled,
      callStartTime,
      callEndTime,
    });
  };

  const handleEditCameraName = (cameraId) => {
    setEditingCameraId(cameraId);
    setIsModalOpen(true);
  };

  const handleSaveCameraName = (newName) => {
    // TODO: API 연동
    setCameras((prev) =>
      prev.map((cam) =>
        cam.id === editingCameraId ? { ...cam, name: newName } : cam
      )
    );
    console.log('카메라 이름 변경:', { cameraId: editingCameraId, newName });
  };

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
                  <h2 className="section-title">점포</h2>
                  <div className="store-cards">
                    {stores.map((store) => (
                      <StoreCard
                        key={store.id}
                        name={store.name}
                        address={store.address}
                        onDelete={() => handleDeleteStore(store.id)}
                      />
                    ))}
                    <button className="store-add-btn">+</button>
                  </div>
                </section>

                {/* 메시지 설정 섹션 */}
                <section className="settings-section">
                  <h2 className="section-title">메시지 설정</h2>
                  <div className="message-settings">
                    <MessageInput
                      label="인사"
                      value={greeting}
                      onChange={setGreeting}
                      placeholder="어서오세요 고객님!"
                    />
                    <MessageInput
                      label="의상행동"
                      value={suspiciousMessage}
                      onChange={setSuspiciousMessage}
                      placeholder="의심 행동 감지 시 표시할 메시지"
                    />
                    <MessageInput
                      label="장기 거주"
                      value={longStayMessage}
                      onChange={setLongStayMessage}
                      placeholder="장기 체류 감지 시 표시할 메시지"
                    />
                  </div>
                </section>

                {/* 고객 호출 설정 */}
                <section className="settings-section">
                  <div className="toggle-row">
                    <ToggleSwitch
                      label="고객 호출 활성화"
                      checked={isCallEnabled}
                      onChange={setIsCallEnabled}
                    />
                    {isCallEnabled && (
                      <TimeSelector
                        label=""
                        startTime={callStartTime}
                        endTime={callEndTime}
                        onStartChange={setCallStartTime}
                        onEndChange={setCallEndTime}
                      />
                    )}
                  </div>
                  <p className="settings-description">
                    활성화된 시간대에 키오스크를 통해 고객이 점주에게 통화를 요청할 수 있습니다.
                  </p>
                </section>

                {/* 실시간 알림 설정 */}
                <section className="settings-section">
                  <ToggleSwitch
                    label="실시간 알림 발송"
                    checked={isAlarmEnabled}
                    onChange={setIsAlarmEnabled}
                  />
                  <p className="settings-description">
                    절도 의심 이벤트 발생 시 실시간으로 알림을 받습니다.
                  </p>
                </section>

                {/* 수정하기 버튼 */}
                <div className="settings-actions">
                  <button className="btn-save" onClick={handleSave}>
                    수정하기
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'camera' && (
              <div className="tab-panel">
                {/* 카메라 관리 섹션 */}
                <section className="settings-section">
                  <div className="camera-tab-list">
                    {cameras.map((camera) => (
                      <CameraTab
                        key={camera.id}
                        label={camera.name}
                        isActive={activeCameraTab === camera.id}
                        onClick={() => setActiveCameraTab(camera.id)}
                        showEditButton={true}
                        onEditClick={() => handleEditCameraName(camera.id)}
                      />
                    ))}
                    <button className="camera-add-btn">+</button>
                  </div>
                  <div className="camera-preview">
                    {cameras
                      .filter((cam) => cam.id === activeCameraTab)
                      .map((camera) => (
                        <CameraCard
                          key={camera.id}
                          name={camera.name}
                          status={camera.status}
                          isOnline={camera.isOnline}
                        />
                      ))}
                  </div>
                </section>

                {/* 카메라 이름 변경 모달 */}
                <CameraNameEditModal
                  isOpen={isModalOpen}
                  onClose={() => setIsModalOpen(false)}
                  currentName={
                    cameras.find((cam) => cam.id === editingCameraId)?.name || ''
                  }
                  onSave={handleSaveCameraName}
                />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default SettingsPage;
