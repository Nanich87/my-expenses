import {
  ContentView,
  EventData,
  Frame,
  GridLayout,
  GridUnitType,
  ItemSpec,
  Label,
  NavigatedData,
  Page,
  StackLayout,
  View,
  fromObject,
} from '@nativescript/core';
import { store } from '~/data/store';
import { Entry, UTILITY_ICONS, UtilityType } from '~/data/types';
import { t } from '~/i18n';
import { formatBgn, formatMoney, monthLabel, shiftMonth, shortMonthLabel } from '~/utils/format';

const CHART_MONTHS = 12;
const CHART_HEIGHT = 120;

let currentType: UtilityType = 'water';

export function onNavigatingTo(args: NavigatedData) {
  const page = args.object as Page;
  if (!args.isBackNavigation) {
    currentType = (page.navigationContext?.type as UtilityType) ?? 'water';
  }
  const entries = store.getByType(currentType);
  const s = t();

  page.bindingContext = fromObject({
    t: s,
    title: `${UTILITY_ICONS[currentType]} ${s.utilities[currentType]}`,
    hasEntries: entries.length > 0,
    years: buildYearTotals(entries),
    items: entries.map((e) => ({
      entry: e,
      monthText: monthLabel(e.month),
      amountText: formatMoney(e.amount),
      detailText: [
        e.originalAmount != null ? s.paidIn(formatBgn(e.originalAmount)) : '',
        e.paid ? '' : s.unpaid,
        e.note ?? '',
      ]
        .filter(Boolean)
        .join(' · '),
    })),
  });

  buildChart(page.getViewById<GridLayout>('chart'), lastMonths(entries));
}

/** Последните 12 календарни месеца до най-новия запис; липсващите месеци са празни. */
function lastMonths(entries: Entry[]): { month: string; entry?: Entry }[] {
  if (entries.length === 0) return [];
  const newest = entries[0].month;
  const result = [];
  for (let i = CHART_MONTHS - 1; i >= 0; i--) {
    const month = shiftMonth(newest, -i);
    result.push({ month, entry: entries.find((e) => e.month === month) });
  }
  return result;
}

function buildYearTotals(entries: Entry[]) {
  const byYear = new Map<string, Entry[]>();
  for (const e of entries) {
    const year = e.month.slice(0, 4);
    byYear.set(year, [...(byYear.get(year) ?? []), e]);
  }
  return [...byYear.entries()].map(([year, list]) => {
    const total = list.reduce((s, e) => s + e.amount, 0);
    return {
      year,
      totalText: formatMoney(total),
      avgText: t().avgPerMonth(formatMoney(total / list.length)),
    };
  });
}

/** Прости стълбове без външна библиотека. */
function buildChart(chart: GridLayout, months: { month: string; entry?: Entry }[]) {
  chart.removeChildren();
  chart.removeColumns();
  const max = Math.max(...months.map((m) => m.entry?.amount ?? 0), 0);

  months.forEach(({ month, entry }, i) => {
    chart.addColumn(new ItemSpec(1, GridUnitType.STAR));

    const column = new StackLayout();
    column.verticalAlignment = 'bottom';
    column.className = 'chart-column';

    const value = new Label();
    value.text = entry ? entry.amount.toFixed(1) : '—';
    value.className = 'chart-value';

    const bar = new ContentView();
    bar.height = entry && max > 0 ? Math.max(3, (entry.amount / max) * CHART_HEIGHT) : 0;
    bar.className = `chart-bar bar-${currentType}`;

    const label = new Label();
    label.text = shortMonthLabel(month);
    label.className = 'chart-label';

    column.addChild(value);
    column.addChild(bar);
    column.addChild(label);
    GridLayout.setColumn(column, i);
    chart.addChild(column);
  });
}

export function onItemTap(args: EventData) {
  const item = (args.object as View).bindingContext;
  Frame.topmost().navigate({ moduleName: 'pages/add-page', context: { entry: item.entry } });
}

export function onAddTap() {
  Frame.topmost().navigate({ moduleName: 'pages/add-page', context: { type: currentType } });
}
