export type UtilityType = 'water' | 'electricity' | 'heating' | 'mobile';

export interface Entry {
  /** Уникален ключ: един запис на вид разход за месец. */
  id: string;
  type: UtilityType;
  /** Формат "ГГГГ-ММ", напр. "2026-12". */
  month: string;
  /** Сума в евро. */
  amount: number;
  paid: boolean;
  note?: string;
  /** За стари сметки в лева: сумата, както е била платена. */
  originalAmount?: number;
  originalCurrency?: 'BGN';
}

export const UTILITY_ORDER: UtilityType[] = ['water', 'electricity', 'heating', 'mobile'];

/** Имената на видовете са в i18n.ts. */
export const UTILITY_ICONS: Record<UtilityType, string> = {
  water: '💧',
  electricity: '⚡',
  heating: '🔥',
  mobile: '📱',
};

export function entryId(type: UtilityType, month: string): string {
  return `${type}-${month}`;
}
