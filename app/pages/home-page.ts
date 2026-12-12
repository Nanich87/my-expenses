import {
  Dialogs,
  EventData,
  Frame,
  NavigatedData,
  Page,
  View,
  fromObject,
} from '@nativescript/core';
import { InvalidBackupError, exportBackup, pickBackup } from '~/data/backup';
import { store } from '~/data/store';
import { Entry, UTILITY_ICONS, UTILITY_ORDER, UtilityType } from '~/data/types';
import { t, toggleLang } from '~/i18n';
import { currentMonth, formatMoney, monthLabel } from '~/utils/format';

let page: Page;

export function onNavigatingTo(args: NavigatedData) {
  page = args.object as Page;
  page.bindingContext = fromObject(buildViewModel());
}

function sum(entries: Entry[]): number {
  return entries.reduce((total, e) => total + e.amount, 0);
}

function buildCard(type: UtilityType) {
  const s = t();
  const [latest, previous] = store.getByType(type);
  let trendText = '';
  let trendClass = '';

  if (latest && previous && previous.amount > 0) {
    const diff = latest.amount - previous.amount;
    const percent = Math.round((Math.abs(diff) / previous.amount) * 100);
    if (percent === 0) {
      trendText = s.noChange;
    } else {
      trendText = `${diff > 0 ? '↑' : '↓'} ${percent}%`;
      trendClass = diff > 0 ? 'trend-up' : 'trend-down';
    }
  }

  return {
    type,
    icon: UTILITY_ICONS[type],
    title: s.utilities[type],
    cardClass: `card card-${type}`,
    amountText: latest ? formatMoney(latest.amount) : '—',
    monthText: latest
      ? monthLabel(latest.month) + (latest.paid ? '' : ` · ${s.unpaid}`)
      : s.noEntries,
    trendText,
    trendClass: `card-trend ${trendClass}`,
  };
}

function buildViewModel() {
  const s = t();
  const now = currentMonth();
  const year = now.slice(0, 4);
  const lastYear = String(Number(year) - 1);
  const monthOfYear = now.slice(5);
  const all = store.getAll();

  const yearTotal = sum(all.filter((e) => e.month.startsWith(year)));
  // Същият период миналата година: януари до текущия месец.
  const lastYearTotal = sum(
    all.filter((e) => e.month.startsWith(lastYear) && e.month.slice(5) <= monthOfYear),
  );
  const monthTotal = sum(all.filter((e) => e.month === now));

  let yearCompareText = '';
  if (lastYearTotal > 0) {
    const diff = yearTotal - lastYearTotal;
    yearCompareText = s.samePeriod(
      lastYear,
      formatMoney(lastYearTotal),
      diff <= 0,
      formatMoney(Math.abs(diff)),
    );
  }

  return {
    t: s,
    yearTitle: s.yearTotal(year),
    yearTotalText: formatMoney(yearTotal),
    yearCompareText,
    monthTotalText: `${monthLabel(now)}: ${formatMoney(monthTotal)}`,
    cards: UTILITY_ORDER.map(buildCard),
  };
}

export function onLangTap() {
  toggleLang();
  refresh();
}

function refresh() {
  page.bindingContext = fromObject(buildViewModel());
}

export async function onExportTap() {
  const s = t();
  try {
    const count = await exportBackup();
    if (count !== null) {
      await Dialogs.alert({ title: s.backup, message: s.exportDone(count), okButtonText: s.ok });
    }
  } catch (e) {
    console.error('Export failed', e);
    await Dialogs.alert({ title: s.exportFailed, message: String(e), okButtonText: s.ok });
  }
}

export async function onImportTap() {
  const s = t();
  try {
    const preview = await pickBackup();
    if (!preview) return;

    if (preview.entries.length === 0) {
      await Dialogs.alert({ title: s.importTitle, message: s.importEmpty, okButtonText: s.ok });
      return;
    }

    const choice = await Dialogs.confirm({
      title: s.importTitle,
      message: s.importSummary(
        preview.entries.length,
        preview.newCount,
        preview.changedCount,
        preview.skippedCount,
      ),
      okButtonText: s.merge,
      neutralButtonText: s.replaceAll,
      cancelButtonText: s.cancel,
    });
    // confirm: true = основният бутон, false = отказ, undefined = неутралният бутон.
    if (choice === false) return;

    if (choice === true) {
      if (preview.newCount + preview.changedCount === 0) {
        await Dialogs.alert({
          title: s.importTitle,
          message: s.importNothingNew,
          okButtonText: s.ok,
        });
        return;
      }
      store.importEntries(preview.entries, 'merge');
      refresh();
      await Dialogs.alert({
        title: s.importTitle,
        message: s.importDone(preview.newCount + preview.changedCount),
        okButtonText: s.ok,
      });
      return;
    }

    const sure = await Dialogs.confirm({
      title: s.replaceAll,
      message: s.replaceConfirm(store.getAll().length),
      okButtonText: s.replaceAll,
      cancelButtonText: s.cancel,
    });
    if (!sure) return;
    store.importEntries(preview.entries, 'replace');
    refresh();
    await Dialogs.alert({
      title: s.importTitle,
      message: s.importDone(preview.entries.length),
      okButtonText: s.ok,
    });
  } catch (e) {
    console.error('Import failed', e);
    const message = e instanceof InvalidBackupError ? s.importInvalid : String(e);
    await Dialogs.alert({ title: s.importFailed, message, okButtonText: s.ok });
  }
}

export function onCardTap(args: EventData) {
  const item = (args.object as View).bindingContext;
  Frame.topmost().navigate({ moduleName: 'pages/history-page', context: { type: item.type } });
}

export function onAddTap() {
  Frame.topmost().navigate({ moduleName: 'pages/add-page', context: {} });
}
