import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card, CardHeader } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { cuotas } from '../data/sample';

export function Quotas() {
  return (
    <div className="space-y-8">
      <SectionHeader
        title="Mis cuotas"
        subtitle="Revisá el estado de tus pagos y subí comprobantes."
      />

      <Card>
        <CardHeader title="Cuotas 2024" description="Vencimiento el día 10 de cada mes." />
        <div className="space-y-4">
          {cuotas.map((cuota) => (
            <div
              key={cuota.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-100 px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">{cuota.month}</p>
                <p className="text-xs text-slate-500">Monto {cuota.amount}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge tone={cuota.status}>{cuota.status}</Badge>
                <Button variant={cuota.status === 'pendiente' ? 'primary' : 'outline'}>
                  {cuota.status === 'pendiente' ? 'Subir comprobante' : 'Ver detalle'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
