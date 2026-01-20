import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from '../routes';
import { Header } from '@/widgets/header';
import { Sidebar } from '@/widgets/sidebar';

export function RouterProvider() {
  return (
    <BrowserRouter>
      <Header />
      <Sidebar />
      <AppRoutes />
    </BrowserRouter>
  );
}
