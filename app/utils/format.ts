import { getLang, t } from '~/i18n';

/** 12.5 → "12,50" (bg) или "12.50" (en). */
export function formatNumber(value: number): string {
  const text = value.toFixed(2);
  return getLang() === 'bg' ? text.replace('.', ',') : text;
}

export function formatMoney(value: number): string {
  return getLang() === 'bg' ? `${formatNumber(value)} €` : `€${formatNumber(value)}`;
}

export function formatBgn(value: number): string {
  return getLang() === 'bg' ? `${formatNumber(value)} лв.` : `BGN ${formatNumber(value)}`;
}

/** "2026-12" → "Декември 2026" / "December 2026" */
export function monthLabel(month: string): string {
  const [y, m] = month.split('-');
  return `${t().months[Number(m) - 1]} ${y}`;
}

/** "2026-12" → "дек" / "Dec" */
export function shortMonthLabel(month: string): string {
  return t().monthsShort[Number(month.split('-')[1]) - 1];
}

export function currentMonth(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

/** Мести месеца с delta (напр. -1 = предходен). */
export function shiftMonth(month: string, delta: number): string {
  const [y, m] = month.split('-').map(Number);
  const index = y * 12 + (m - 1) + delta;
  return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}`;
}

/** Приема "12,50" или "12.50". Връща null при невалиден вход. */
export function parseAmount(text: string): number | null {
  const value = Number(
    String(text ?? '')
      .trim()
      .replace(',', '.'),
  );
  if (!text || !Number.isFinite(value) || value < 0) return null;
  return Math.round(value * 100) / 100;
}
