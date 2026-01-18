import { type PropsWithChildren } from 'react';

const colorMap: Record<string, string> = {
  aprobado: 'bg-emerald-100 text-emerald-700',
  presentado: 'bg-amber-100 text-amber-700',
  rechazado: 'bg-rose-100 text-rose-700',
  pendiente: 'bg-slate-100 text-slate-600',
};

export function Badge({ tone = 'pendiente', children }: PropsWithChildren<{ tone?: string }>) {
  const classes = colorMap[tone] ?? colorMap.pendiente;
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${classes}`}>{children}</span>;
}
