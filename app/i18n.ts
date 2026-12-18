import { ApplicationSettings, Device } from '@nativescript/core';
import { UtilityType } from './data/types';

export type Lang = 'bg' | 'en';

const LANG_KEY = 'app.language';

interface Strings {
  appTitle: string;
  langToggle: string;
  yearTotal: (year: string) => string;
  samePeriod: (year: string, amount: string, saved: boolean, diff: string) => string;
  noChange: string;
  noEntries: string;
  unpaid: string;
  tapHint: string;
  addBill: string;
  add: string;
  last12: string;
  byYear: string;
  allBills: string;
  noEntriesYet: string;
  paidIn: (amount: string) => string;
  avgPerMonth: (amount: string) => string;
  newBill: string;
  editBill: string;
  type: string;
  month: string;
  amount: string;
  paid: string;
  note: string;
  noteHint: string;
  amountHint: string;
  save: string;
  delete: string;
  ok: string;
  cancel: string;
  invalidAmountTitle: string;
  invalidAmountMessage: string;
  existsTitle: string;
  existsMessage: (title: string, month: string) => string;
  replace: string;
  deleteTitle: string;
  deleteMessage: (title: string, month: string) => string;
  backup: string;
  backupHint: string;
  exportButton: string;
  importButton: string;
  exportDone: (count: number) => string;
  exportFailed: string;
  importTitle: string;
  importFailed: string;
  importInvalid: string;
  importEmpty: string;
  importNothingNew: string;
  importSummary: (total: number, added: number, changed: number, skipped: number) => string;
  merge: string;
  replaceAll: string;
  replaceConfirm: (count: number) => string;
  importDone: (count: number) => string;
  /** Пълно име на вида разход (карти, заглавия). */
  utilities: Record<UtilityType, string>;
  /** Кратко име за превключвателя във формата. */
  segments: Record<UtilityType, string>;
  months: string[];
  monthsShort: string[];
}

const STRINGS: Record<Lang, Strings> = {
  bg: {
    appTitle: 'Моите сметки',
    langToggle: 'EN',
    yearTotal: (year) => `Общо за ${year}`,
    samePeriod: (year, amount, saved, diff) =>
      `${year} за същия период: ${amount} (${saved ? 'спестени' : 'повече с'} ${diff})`,
    noChange: '= без промяна',
    noEntries: 'Няма записи',
    unpaid: 'неплатено',
    tapHint: 'Докосни карта за история и графика',
    addBill: '+ Добави сметка',
    add: '+ Добави',
    last12: 'Последните 12 месеца (€)',
    byYear: 'По години',
    allBills: 'Всички сметки',
    noEntriesYet: 'Още няма записи.',
    paidIn: (amount) => `платено ${amount}`,
    avgPerMonth: (amount) => `средно ${amount} / месец`,
    newBill: 'Нова сметка',
    editBill: 'Редакция',
    type: 'Вид',
    month: 'Месец',
    amount: 'Сума (€)',
    paid: 'Платено',
    note: 'Бележка (по желание)',
    noteHint: 'напр. показание 1234',
    amountHint: '0,00',
    save: 'Запази',
    delete: 'Изтрий',
    ok: 'OK',
    cancel: 'Отказ',
    invalidAmountTitle: 'Невалидна сума',
    invalidAmountMessage: 'Въведи сума, напр. 12,50',
    existsTitle: 'Вече има запис',
    existsMessage: (title, month) => `${title} за ${month} вече е въведена. Да я заменя ли?`,
    replace: 'Замени',
    deleteTitle: 'Изтриване',
    deleteMessage: (title, month) => `Да изтрия ли ${title.toLowerCase()} за ${month}?`,
    backup: 'Архив',
    backupHint: 'Запази всички сметки във файл или ги възстанови от архив.',
    exportButton: '⬆ Експорт',
    importButton: '⬇ Импорт',
    exportDone: (count) => `Записани сметки: ${count}`,
    exportFailed: 'Неуспешен експорт',
    importTitle: 'Импорт от архив',
    importFailed: 'Неуспешен импорт',
    importInvalid: 'Файлът не е архив от това приложение.',
    importEmpty: 'В архива няма сметки.',
    importNothingNew: 'Всички сметки от архива вече са в приложението.',
    importSummary: (total, added, changed, skipped) =>
      `Сметки в архива: ${total}\nНови: ${added}\nРазлични от текущите: ${changed}` +
      (skipped ? `\nПовредени (ще бъдат пропуснати): ${skipped}` : '') +
      '\n\nОбедини: добавя новите и обновява различните.\nЗамени всичко: изтрива текущите данни и зарежда само архива.',
    merge: 'Обедини',
    replaceAll: 'Замени всичко',
    replaceConfirm: (count) =>
      `Текущите сметки (${count}) ще бъдат изтрити и заменени с архива. Продължаваш ли?`,
    importDone: (count) => `Импортирани сметки: ${count}`,
    utilities: {
      water: 'Вода',
      electricity: 'Ток',
      heating: 'Парно и топла вода',
      mobile: 'Мобилни услуги',
    },
    segments: { water: 'Вода', electricity: 'Ток', heating: 'ТЕЦ', mobile: 'GSM' },
    months: [
      'Януари',
      'Февруари',
      'Март',
      'Април',
      'Май',
      'Юни',
      'Юли',
      'Август',
      'Септември',
      'Октомври',
      'Ноември',
      'Декември',
    ],
    monthsShort: [
      'яну',
      'фев',
      'мар',
      'апр',
      'май',
      'юни',
      'юли',
      'авг',
      'сеп',
      'окт',
      'ное',
      'дек',
    ],
  },
  en: {
    appTitle: 'My Bills',
    langToggle: 'БГ',
    yearTotal: (year) => `Total for ${year}`,
    samePeriod: (year, amount, saved, diff) =>
      `${year}, same period: ${amount} (${saved ? 'saved' : 'up by'} ${diff})`,
    noChange: '= no change',
    noEntries: 'No entries',
    unpaid: 'unpaid',
    tapHint: 'Tap a card for history and chart',
    addBill: '+ Add bill',
    add: '+ Add',
    last12: 'Last 12 months (€)',
    byYear: 'By year',
    allBills: 'All bills',
    noEntriesYet: 'No entries yet.',
    paidIn: (amount) => `paid ${amount}`,
    avgPerMonth: (amount) => `avg ${amount} / month`,
    newBill: 'New bill',
    editBill: 'Edit bill',
    type: 'Type',
    month: 'Month',
    amount: 'Amount (€)',
    paid: 'Paid',
    note: 'Note (optional)',
    noteHint: 'e.g. meter reading 1234',
    amountHint: '0.00',
    save: 'Save',
    delete: 'Delete',
    ok: 'OK',
    cancel: 'Cancel',
    invalidAmountTitle: 'Invalid amount',
    invalidAmountMessage: 'Enter an amount, e.g. 12.50',
    existsTitle: 'Bill already exists',
    existsMessage: (title, month) => `${title} for ${month} is already entered. Replace it?`,
    replace: 'Replace',
    deleteTitle: 'Delete bill',
    deleteMessage: (title, month) => `Delete ${title.toLowerCase()} for ${month}?`,
    backup: 'Backup',
    backupHint: 'Save all bills to a file or restore them from a backup.',
    exportButton: '⬆ Export',
    importButton: '⬇ Import',
    exportDone: (count) => `Bills saved: ${count}`,
    exportFailed: 'Export failed',
    importTitle: 'Import backup',
    importFailed: 'Import failed',
    importInvalid: 'This file is not a backup from this app.',
    importEmpty: 'The backup contains no bills.',
    importNothingNew: 'All bills from the backup are already in the app.',
    importSummary: (total, added, changed, skipped) =>
      `Bills in backup: ${total}\nNew: ${added}\nDifferent from current: ${changed}` +
      (skipped ? `\nDamaged (will be skipped): ${skipped}` : '') +
      '\n\nMerge: adds new bills and updates changed ones.\nReplace all: deletes current data and loads only the backup.',
    merge: 'Merge',
    replaceAll: 'Replace all',
    replaceConfirm: (count) =>
      `Your current bills (${count}) will be deleted and replaced by the backup. Continue?`,
    importDone: (count) => `Bills imported: ${count}`,
    utilities: {
      water: 'Water',
      electricity: 'Electricity',
      heating: 'Heating & hot water',
      mobile: 'Mobile services',
    },
    segments: { water: 'Water', electricity: 'Power', heating: 'Heat', mobile: 'Mobile' },
    months: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    monthsShort: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
  },
};

function detectLang(): Lang {
  const saved = ApplicationSettings.getString(LANG_KEY);
  if (saved === 'bg' || saved === 'en') return saved;
  // Без избор: следваме езика на телефона.
  return (Device.language ?? '').toLowerCase().startsWith('bg') ? 'bg' : 'en';
}

let lang: Lang = detectLang();

export function getLang(): Lang {
  return lang;
}

export function toggleLang(): void {
  lang = lang === 'bg' ? 'en' : 'bg';
  ApplicationSettings.setString(LANG_KEY, lang);
}

/** Текстовете за текущия език. */
export function t(): Strings {
  return STRINGS[lang];
}
