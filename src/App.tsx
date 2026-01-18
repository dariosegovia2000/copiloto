import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { Admin } from './pages/Admin';
import { Auth } from './pages/Auth';
import { Carnet } from './pages/Carnet';
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { Quotas } from './pages/Quotas';

const router = createBrowserRouter([
  { path: '/auth', element: <Auth /> },
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'perfil', element: <Profile /> },
      { path: 'cuotas', element: <Quotas /> },
      { path: 'carnet', element: <Carnet /> },
      { path: 'admin', element: <Admin /> }
    ]
  }
]);

export function App() {
  return <RouterProvider router={router} />;
}
