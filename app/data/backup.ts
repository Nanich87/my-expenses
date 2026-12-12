import { AndroidActivityResultEventData, Application } from '@nativescript/core';
import { store } from './store';
import { Entry, UTILITY_ORDER, entryId } from './types';

/**
 * Архивиране чрез стандартния файлов избор на Android (Storage Access Framework):
 * потребителят сам избира къде да запише / откъде да зареди файла, без нужда от разрешения.
 */

const BACKUP_APP = 'my-expenses';
const BACKUP_VERSION = 1;
const REQUEST_EXPORT = 4201;
const REQUEST_IMPORT = 4202;

export interface BackupFile {
  app: string;
  version: number;
  exportedAt: string;
  entries: Entry[];
}

export interface ImportPreview {
  entries: Entry[];
  newCount: number;
  changedCount: number;
  skippedCount: number;
}

export class InvalidBackupError extends Error {}

function activity(): android.app.Activity {
  return Application.android.foregroundActivity ?? Application.android.startActivity;
}

/** Отваря системен екран и чака резултата (избрания файл). */
function pickFile(
  intent: android.content.Intent,
  requestCode: number,
): Promise<android.net.Uri | null> {
  return new Promise((resolve) => {
    const onResult = (args: AndroidActivityResultEventData) => {
      if (args.requestCode !== requestCode) return;
      Application.android.off('activityResult', onResult);
      const ok = args.resultCode === android.app.Activity.RESULT_OK;
      const uri = ok && args.intent ? args.intent.getData() : null;
      // Резултатът идва преди приложението да е отново активно; диалог, показан тогава,
      // се затваря веднага. Изчакваме да се върне на преден план.
      const onResumed = () => {
        Application.android.off('activityResumed', onResumed);
        setTimeout(() => resolve(uri), 0);
      };
      Application.android.on('activityResumed', onResumed);
    };
    Application.android.on('activityResult', onResult);
    activity().startActivityForResult(intent, requestCode);
  });
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Връща броя записани сметки или null, ако потребителят се откаже. */
export async function exportBackup(): Promise<number | null> {
  const intent = new android.content.Intent(android.content.Intent.ACTION_CREATE_DOCUMENT);
  intent.addCategory(android.content.Intent.CATEGORY_OPENABLE);
  intent.setType('application/json');
  intent.putExtra(android.content.Intent.EXTRA_TITLE, `bills-backup-${today()}.json`);

  const uri = await pickFile(intent, REQUEST_EXPORT);
  if (!uri) return null;

  const entries = store.getAll();
  const backup: BackupFile = {
    app: BACKUP_APP,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    entries,
  };

  // "wt" = презаписва файла, ако вече съществува.
  const stream = activity().getContentResolver().openOutputStream(uri, 'wt');
  const writer = new java.io.OutputStreamWriter(stream, 'UTF-8');
  try {
    writer.write(JSON.stringify(backup, null, 2));
  } finally {
    writer.close();
  }
  return entries.length;
}

/** Избор на файл и проверка на съдържанието. null = потребителят се отказа. */
export async function pickBackup(): Promise<ImportPreview | null> {
  const intent = new android.content.Intent(android.content.Intent.ACTION_OPEN_DOCUMENT);
  intent.addCategory(android.content.Intent.CATEGORY_OPENABLE);
  // Някои файлови мениджъри не разпознават .json, затова допускаме всички файлове.
  intent.setType('*/*');

  const uri = await pickFile(intent, REQUEST_IMPORT);
  if (!uri) return null;

  const text = readText(uri);
  return previewImport(parseBackup(text));
}

function readText(uri: android.net.Uri): string {
  const stream = activity().getContentResolver().openInputStream(uri);
  const reader = new java.io.BufferedReader(new java.io.InputStreamReader(stream, 'UTF-8'));
  const lines: string[] = [];
  try {
    let line: string | null;
    while ((line = reader.readLine()) !== null) lines.push(line);
  } finally {
    reader.close();
  }
  return lines.join('\n');
}

/** Проверява файла; невалидните записи се броят и пропускат. */
export function parseBackup(text: string): { entries: Entry[]; skippedCount: number } {
  let data: Partial<BackupFile>;
  try {
    data = JSON.parse(text);
  } catch {
    throw new InvalidBackupError('not json');
  }
  if (!data || data.app !== BACKUP_APP || !Array.isArray(data.entries)) {
    throw new InvalidBackupError('not a backup');
  }

  const entries: Entry[] = [];
  let skippedCount = 0;
  for (const raw of data.entries as any[]) {
    const entry = toEntry(raw);
    if (entry) entries.push(entry);
    else skippedCount++;
  }
  return { entries, skippedCount };
}

function toEntry(raw: any): Entry | null {
  if (!raw || typeof raw !== 'object') return null;
  const { type, month, amount, paid, note, originalAmount, originalCurrency } = raw;
  if (!UTILITY_ORDER.includes(type)) return null;
  if (typeof month !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return null;
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount < 0) return null;

  const entry: Entry = { id: entryId(type, month), type, month, amount, paid: paid === true };
  if (typeof note === 'string' && note.trim()) entry.note = note.trim();
  if (
    typeof originalAmount === 'number' &&
    Number.isFinite(originalAmount) &&
    originalCurrency === 'BGN'
  ) {
    entry.originalAmount = originalAmount;
    entry.originalCurrency = 'BGN';
  }
  return entry;
}

function sameEntry(a: Entry, b: Entry): boolean {
  return (
    a.amount === b.amount &&
    a.paid === b.paid &&
    (a.note ?? '') === (b.note ?? '') &&
    a.originalAmount === b.originalAmount
  );
}

export function previewImport(parsed: { entries: Entry[]; skippedCount: number }): ImportPreview {
  let newCount = 0;
  let changedCount = 0;
  for (const entry of parsed.entries) {
    const existing = store.get(entry.type, entry.month);
    if (!existing) newCount++;
    else if (!sameEntry(existing, entry)) changedCount++;
  }
  return { entries: parsed.entries, newCount, changedCount, skippedCount: parsed.skippedCount };
}
