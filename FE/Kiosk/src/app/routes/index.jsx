import { Routes, Route } from 'react-router-dom';
import { KioskMainPage } from '../../pages/kiosk-main';

// TODO: 나중에 구현할 페이지들
const ProductScanPage = () => <div>물건 조회 화면 (구현 예정)</div>;
const CommunicationPage = () => <div>소통 화면 (구현 예정)</div>;

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<KioskMainPage />} />
      <Route path="/product-scan" element={<ProductScanPage />} />
      <Route path="/communication" element={<CommunicationPage />} />
    </Routes>
  );
}
