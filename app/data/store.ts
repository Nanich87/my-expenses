import { ApplicationSettings } from '@nativescript/core';
import { Entry, UtilityType, entryId } from './types';
import { buildSeedEntries } from './seed-data';

const STORAGE_KEY = 'expenses.entries.v1';

let cache: Entry[] | null = null;

function load(): Entry[] {
  if (cache) return cache;
  const raw = ApplicationSettings.getString(STORAGE_KEY);
  if (raw) {
    try {
      cache = JSON.parse(raw) as Entry[];
    } catch (e) {
      console.error('Повредени данни, зареждам началните.', e);
    }
  }
  if (!cache) {
    // Първо стартиране: зареждаме данните от Разходи.md.
    cache = buildSeedEntries();
    persist();
  }
  return cache;
}

function persist(): void {
  ApplicationSettings.setString(STORAGE_KEY, JSON.stringify(cache));
}

/** Най-новите месеци първи. */
function byMonthDesc(a: Entry, b: Entry): number {
  return b.month.localeCompare(a.month);
}

export const store = {
  getAll(): Entry[] {
    return [...load()].sort(byMonthDesc);
  },

  getByType(type: UtilityType): Entry[] {
    return load()
      .filter((e) => e.type === type)
      .sort(byMonthDesc);
  },

  get(type: UtilityType, month: string): Entry | undefined {
    const id = entryId(type, month);
    return load().find((e) => e.id === id);
  },

  /** Записва (или заменя) сметката за даден вид и месец. replaceId премахва стария запис при редакция. */
  save(data: Omit<Entry, 'id'>, replaceId?: string): Entry {
    const entry: Entry = { ...data, id: entryId(data.type, data.month) };
    cache = load().filter((e) => e.id !== entry.id && e.id !== replaceId);
    cache.push(entry);
    persist();
    return entry;
  },

  /** merge: добавя новите и заменя съвпадащите (вид + месец); replace: изтрива всичко и зарежда само тези. */
  importEntries(entries: Entry[], mode: 'merge' | 'replace'): void {
    const incoming = new Map(entries.map((e) => [e.id, e]));
    const kept = mode === 'replace' ? [] : load().filter((e) => !incoming.has(e.id));
    cache = [...kept, ...incoming.values()];
    persist();
  },

  remove(id: string): void {
    cache = load().filter((e) => e.id !== id);
    persist();
  },
};
