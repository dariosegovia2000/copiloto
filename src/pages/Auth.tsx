import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';

export function Auth() {
  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-8 px-6 py-12">
      <SectionHeader
        title="Acceso de socios"
        subtitle="Registrate o ingresá con tu email para comenzar."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h3 className="text-lg font-semibold text-slate-900">Ingresar</h3>
          <p className="mt-1 text-sm text-slate-500">Usá tu email verificado.</p>
          <div className="mt-4 space-y-3 text-sm text-slate-500">
            <div className="rounded-2xl border px-4 py-3">Email</div>
            <div className="rounded-2xl border px-4 py-3">Contraseña</div>
          </div>
          <Button className="mt-6 w-full">Ingresar</Button>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-slate-900">Registro</h3>
          <p className="mt-1 text-sm text-slate-500">Necesitamos tu DNI y email.</p>
          <div className="mt-4 space-y-3 text-sm text-slate-500">
            <div className="rounded-2xl border px-4 py-3">DNI</div>
            <div className="rounded-2xl border px-4 py-3">Email</div>
            <div className="rounded-2xl border px-4 py-3">Contraseña</div>
          </div>
          <Button className="mt-6 w-full">Crear cuenta</Button>
        </Card>
      </div>
    </div>
  );
}
