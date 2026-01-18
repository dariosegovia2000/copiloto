import { NavLink, Outlet } from 'react-router-dom';
import { Button } from './Button';

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition ${
    isActive ? 'bg-river-red text-white' : 'text-slate-600 hover:bg-slate-100'
  }`;

export function AppShell() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-river-red">Filial</p>
            <h1 className="text-xl font-semibold text-slate-900">River Plate Santa Rosa</h1>
          </div>
          <Button variant="outline">Cerrar sesión</Button>
        </div>
        <nav className="mx-auto flex w-full max-w-6xl flex-wrap gap-2 px-6 pb-4">
          <NavLink to="/" className={linkClasses} end>
            Inicio
          </NavLink>
          <NavLink to="/perfil" className={linkClasses}>
            Mi perfil
          </NavLink>
          <NavLink to="/cuotas" className={linkClasses}>
            Mis cuotas
          </NavLink>
          <NavLink to="/carnet" className={linkClasses}>
            Mi carnet
          </NavLink>
          <NavLink to="/admin" className={linkClasses}>
            Panel admin
          </NavLink>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}
