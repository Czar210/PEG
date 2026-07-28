/** Formatação de datas/durações para o Dashboard e cards de projeto. */

/** "agora" · "12 min atrás" · "ontem" · "3 dias atrás" · "2 sem atrás" · "12/03/2026" */
export function formatRelative(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return '—';

  const diffMs  = Date.now() - then;
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return 'agora';
  if (minutes < 60) return `${minutes} min atrás`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h atrás`;

  const days = Math.floor(hours / 24);
  if (days === 1) return 'ontem';
  if (days < 7) return `${days} dias atrás`;

  const weeks = Math.floor(days / 7);
  if (weeks <= 4) return `${weeks} sem atrás`;

  return new Date(iso).toLocaleDateString('pt-BR');
}

/** Segundos → "MM:SS" (minutos sem teto: 90s → "01:30", 3900s → "65:00"). */
export function formatDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}
