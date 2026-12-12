import { SEED_ROWS } from './seed-rows';
import { Entry, entryId } from './types';

/** Месец, вода, парно, ток. null = няма сметка за този месец. */
export type SeedRow = [
  month: string,
  water: number | null,
  heating: number | null,
  electricity: number | null,
];

/** От този месец сумите са в евро; преди това в лева. */
const EURO_SINCE = '2026-01';

/** Официалният фиксиран курс при приемането на еврото. */
export const BGN_PER_EUR = 1.95583;

export function buildSeedEntries(): Entry[] {
  const entries: Entry[] = [];

  for (const [month, water, heating, electricity] of SEED_ROWS) {
    const values = { water, heating, electricity };

    for (const type of ['water', 'heating', 'electricity'] as const) {
      const value = values[type];
      if (value === null) continue;

      const inBgn = month < EURO_SINCE;
      entries.push({
        id: entryId(type, month),
        type,
        month,
        amount: inBgn ? Math.round((value / BGN_PER_EUR) * 100) / 100 : value,
        paid: true,
        ...(inBgn ? { originalAmount: value, originalCurrency: 'BGN' as const } : {}),
      });
    }
  }

  return entries;
}
