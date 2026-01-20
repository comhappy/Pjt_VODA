import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from '../routes';
import { Header } from '@/widgets/header';

export function RouterProvider() {
  return (
    <BrowserRouter>
      <Header />
      <AppRoutes />
    </BrowserRouter>
  );
}
