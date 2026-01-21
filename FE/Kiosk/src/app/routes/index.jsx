import { Routes, Route } from 'react-router-dom';
import { KioskMainPage } from '../../pages/kiosk-main';
import { CommunicationPage } from '../../pages/communication';
import { ProductScanPage } from '../../pages/product-scan';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<KioskMainPage />} />
      <Route path="/product-scan" element={<ProductScanPage />} />
      <Route path="/communication" element={<CommunicationPage />} />
    </Routes>
  );
}
