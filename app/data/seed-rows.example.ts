import type { SeedRow } from './seed-data';

/**
 * Примерни начални данни (измислени суми).
 * Example initial data (made-up amounts).
 *
 * При `npm install` този файл се копира като seed-rows.ts, ако той липсва.
 * Сложи там своите сметки; seed-rows.ts не се качва в git.
 *
 * On `npm install` this file is copied to seed-rows.ts if that file is missing.
 * Put your own bills there; seed-rows.ts is not committed to git.
 *
 * Суми до декември 2025 г. са в лева, от януари 2026 г. в евро.
 * Amounts up to December 2025 are in BGN, from January 2026 in EUR.
 * null = няма сметка за този месец / no bill for this month.
 */

//  month      water  heating power
// prettier-ignore
export const SEED_ROWS: SeedRow[] = [
  ['2025-10',  9.80, 14.20, 4.10],
  ['2025-11', 10.40, 22.60, 4.90],
  ['2025-12', 11.10, 31.50, 5.60],
  ['2026-01',  5.60, 17.30, 2.90],
  ['2026-02',  5.20, 16.10, 2.70],
  ['2026-03',  5.90, 12.40, 2.40],
  ['2026-04',  5.40,  8.90, 2.10],
  ['2026-05',  null,  6.20, 1.90],
  ['2026-06',  6.10,  5.80, 2.20],
];
