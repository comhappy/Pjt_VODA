import { Routes, Route } from 'react-router-dom';
import { KioskMainPage } from '@/pages/kiosk-main';
import { CommunicationPage } from '@/pages/communication';
import { ProductScanPage } from '@/pages/product-scan';
import { PaymentCompletePage } from '@/pages/payment-complete';
import { DevPublisherPage } from '@/pages/dev-publisher';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<KioskMainPage />} />
      <Route path="/product-scan" element={<ProductScanPage />} />
      <Route path="/communication" element={<CommunicationPage />} />
      <Route path="/payment-complete" element={<PaymentCompletePage />} />
      <Route path="/dev/publisher" element={<DevPublisherPage />} />
    </Routes>
  );
}
