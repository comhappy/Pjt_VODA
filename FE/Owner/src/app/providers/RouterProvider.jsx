import { BrowserRouter, useLocation } from 'react-router-dom';
import { AppRoutes } from '../routes';
import { Header } from '@/widgets/header';
import { Sidebar } from '@/widgets/sidebar';

// 실제 로직을 담당할 내부 컴포넌트 분리
function RouterContent() {
  const location = useLocation(); // 현재 주소 가져오기
  const isLoginPage = location.pathname === '/login'; // 현재 주소가 /login인지 확인

  return (
    <>
      {/* 로그인 페이지가 아닐 때만 헤더와 사이드바를 렌더링 */}
      {!isLoginPage && <Header />}
      {!isLoginPage && <Sidebar />}
      
      {/* 페이지 알맹이 */}
      <AppRoutes />
    </>
  );
}

export function RouterProvider() {
  return (
    <BrowserRouter>
      <RouterContent />
    </BrowserRouter>
  );
}