import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card, CardHeader } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { StatCard } from '../components/StatCard';
import { adminApprovals } from '../data/sample';

export function Admin() {
  return (
    <div className="space-y-8">
      <SectionHeader
        title="Panel administrativo"
        subtitle="Gestión de socios, cuotas y aprobaciones en un solo lugar."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Socios activos" value="182" helper="+6 este mes" />
        <StatCard label="Cuotas en deuda" value="$94.000" helper="43 cuotas pendientes" />
        <StatCard label="Comprobantes pendientes" value="12" helper="Requieren revisión" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader title="Aprobaciones pendientes" description="Comprobantes presentados" />
          <div className="space-y-4">
            {adminApprovals.map((item) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.socio}</p>
                  <p className="text-xs text-slate-500">{item.month} · {item.method}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone={item.status}>presentado</Badge>
                  <Button>Aprobar</Button>
                  <Button variant="outline">Rechazar</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Acciones rápidas" description="Tareas frecuentes del equipo" />
          <div className="flex flex-col gap-3">
            <Button>Generar cuotas 2025</Button>
            <Button variant="outline">Gestión de socios</Button>
            <Button variant="outline">Reportes por mes</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
