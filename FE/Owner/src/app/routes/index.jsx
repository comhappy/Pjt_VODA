import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardPage } from '@/pages/dashboard';
import { TimelinePage } from '@/pages/timeline';
import { RecordsPage } from '@/pages/records';
import { SettingsPage } from '@/pages/settings';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/timeline" element={<TimelinePage />} />
      <Route path="/records" element={<RecordsPage />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>
  );
}
