import { Button } from '../components/Button';
import { Card, CardHeader } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';

export function Profile() {
  return (
    <div className="space-y-8">
      <SectionHeader
        title="Mi perfil"
        subtitle="Completá tu ficha para activar tu carnet digital."
      />

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader title="Datos personales" description="Los campos marcados son obligatorios." />
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { label: 'DNI', value: '32.123.456', locked: true },
              { label: 'N° socio filial', value: 'FRP-0142', locked: true },
              { label: 'Apellidos', value: 'Ruiz' },
              { label: 'Nombres', value: 'Sofía' },
              { label: 'Email', value: 'sofia@email.com' },
              { label: 'Teléfono móvil', value: '+54 9 2954 000000' },
              { label: 'Dirección', value: 'Av. Uruguay 120' },
              { label: 'Localidad', value: 'Santa Rosa' }
            ].map((field) => (
              <div key={field.label} className="space-y-1">
                <p className="text-xs font-semibold uppercase text-slate-500">{field.label}</p>
                <div className={`rounded-2xl border px-4 py-3 text-sm ${field.locked ? 'bg-slate-100' : 'bg-white'}`}>
                  {field.value}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button>Guardar cambios</Button>
            <Button variant="outline">Subir foto de perfil</Button>
            <Button variant="outline">Subir DNI</Button>
          </div>
        </Card>

        <Card>
          <CardHeader title="Estado de registro" description="Indicadores clave de tu ficha." />
          <div className="space-y-4 text-sm text-slate-600">
            <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
              <span>Registro completo</span>
              <span className="font-semibold text-emerald-600">Sí</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
              <span>Foto carnet</span>
              <span className="font-semibold text-emerald-600">Cargada</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
              <span>Fotocopia DNI</span>
              <span className="font-semibold text-amber-600">Pendiente</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
