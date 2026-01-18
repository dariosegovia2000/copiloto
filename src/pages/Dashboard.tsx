import { Button } from '../components/Button';
import { Card, CardHeader } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { StatCard } from '../components/StatCard';
import { upcomingQuota } from '../data/sample';

export function Dashboard() {
  return (
    <div className="space-y-8">
      <SectionHeader
        title="Bienvenido, Sofía"
        subtitle="Estado general de tu afiliación y accesos rápidos."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Estado de afiliación" value="Activa" helper="Registro completo" />
        <StatCard label="Próxima cuota" value={upcomingQuota.month} helper={`Vence ${upcomingQuota.due}`} />
        <StatCard label="Deuda actual" value="$2.000" helper="2 cuotas pendientes" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader title="Acciones rápidas" description="Gestioná tu cuenta en segundos." />
          <div className="grid gap-3 sm:grid-cols-2">
            <Button>Completar perfil</Button>
            <Button variant="outline">Subir comprobante</Button>
            <Button variant="outline">Descargar carnet</Button>
            <Button variant="outline">Contactar soporte</Button>
          </div>
        </Card>

        <Card>
          <CardHeader title="Estado de tu última cuota" description="Seguimiento del pago más reciente." />
          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">Cuota</p>
              <p className="text-lg font-semibold text-slate-900">{upcomingQuota.month}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Monto</p>
              <p className="text-lg font-semibold text-slate-900">{upcomingQuota.amount}</p>
            </div>
            <Button className="w-full">Enviar comprobante</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
