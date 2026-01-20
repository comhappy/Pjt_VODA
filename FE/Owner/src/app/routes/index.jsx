import { Routes, Route, Navigate } from 'react-router-dom';
import { TimelinePage } from '@/pages/timeline';

export function AppRoutes() {
  return (
    <Routes>
      {/* TODO: 다른 페이지 라우트 추가 */}
      <Route path="/" element={<Navigate to="/timeline" replace />} />
      <Route path="/timeline" element={<TimelinePage />} />
    </Routes>
  );
}
