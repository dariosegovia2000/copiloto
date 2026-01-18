import { Button } from '../components/Button';
import { Card, CardHeader } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';

export function Carnet() {
  return (
    <div className="space-y-8">
      <SectionHeader
        title="Mi carnet digital"
        subtitle="Presentalo en acceso y compartilo por WhatsApp."
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader title="Carnet activo" description="Vigencia 01/01/2024 - 31/12/2024" />
          <div className="flex flex-col gap-6 rounded-3xl border border-dashed border-river-red/40 bg-river-light p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">Socio/a</p>
                <p className="text-xl font-semibold text-slate-900">Sofía Ruiz</p>
              </div>
              <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-river-red">Activo</span>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <div className="h-24 w-24 rounded-2xl bg-white/80" />
              <div>
                <p className="text-xs uppercase text-slate-500">QR</p>
                <div className="mt-2 h-28 w-28 rounded-2xl bg-white" />
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button>Descargar PDF</Button>
              <Button variant="outline">Compartir por WhatsApp</Button>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Estado del carnet" description="Indicadores rápidos." />
          <div className="space-y-4 text-sm text-slate-600">
            <div className="rounded-2xl bg-slate-50 px-4 py-3">
              <p className="text-xs uppercase text-slate-500">QR generado</p>
              <p className="mt-2 text-base font-semibold text-slate-900">Sí, vigente</p>
            </div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3">
              <p className="text-xs uppercase text-slate-500">Envío WhatsApp</p>
              <p className="mt-2 text-base font-semibold text-slate-900">Fallback activo</p>
              <p className="text-xs text-slate-500">Abrirá WhatsApp con mensaje prearmado.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
