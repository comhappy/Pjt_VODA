import { Routes, Route } from 'react-router-dom';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<div>Kiosk Home</div>} />
    </Routes>
  );
}
