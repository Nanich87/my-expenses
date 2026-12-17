import {
  Dialogs,
  Frame,
  NavigatedData,
  Observable,
  Page,
  SegmentedBar,
  SegmentedBarItem,
  fromObject,
} from '@nativescript/core';
import { store } from '~/data/store';
import { Entry, UTILITY_ICONS, UTILITY_ORDER, UtilityType } from '~/data/types';
import { t } from '~/i18n';
import { currentMonth, formatNumber, monthLabel, parseAmount, shiftMonth } from '~/utils/format';

let editing: Entry | undefined;
let vm: Observable;
let typeBar: SegmentedBar;

export function onNavigatingTo(args: NavigatedData) {
  if (args.isBackNavigation) return;
  const page = args.object as Page;
  const context = (page.navigationContext ?? {}) as { entry?: Entry; type?: UtilityType };
  editing = context.entry;
  const s = t();

  const type = editing?.type ?? context.type ?? 'water';
  const month = editing?.month ?? currentMonth();

  // Бутоните за вид се създават тук, за да са на текущия език.
  typeBar = page.getViewById<SegmentedBar>('typeBar');
  typeBar.items = UTILITY_ORDER.map((u) => {
    const item = new SegmentedBarItem();
    item.title = `${UTILITY_ICONS[u]} ${s.segments[u]}`;
    return item;
  });
  typeBar.selectedIndex = UTILITY_ORDER.indexOf(type);

  // Имената тук не бива да съвпадат с ключ от t, ползван в XML (напр. paid и t.paid):
  // при промяна NativeScript влиза в безкраен цикъл и приложението забива.
  vm = fromObject({
    t: s,
    title: editing ? s.editBill : s.newBill,
    isEdit: !!editing,
    selectedMonth: month,
    monthText: monthLabel(month),
    amountText: editing ? formatNumber(editing.amount) : '',
    isPaid: editing?.paid ?? false,
    noteText: editing?.note ?? '',
  });
  page.bindingContext = vm;
}

function changeMonth(delta: number) {
  const month = shiftMonth(vm.get('selectedMonth'), delta);
  vm.set('selectedMonth', month);
  vm.set('monthText', monthLabel(month));
}

export function onPrevMonth() {
  changeMonth(-1);
}

export function onNextMonth() {
  changeMonth(1);
}

export async function onSave() {
  const s = t();
  const amount = parseAmount(vm.get('amountText'));
  if (amount === null) {
    await Dialogs.alert({
      title: s.invalidAmountTitle,
      message: s.invalidAmountMessage,
      okButtonText: s.ok,
    });
    return;
  }

  const type = UTILITY_ORDER[typeBar.selectedIndex];
  const month: string = vm.get('selectedMonth');
  const existing = store.get(type, month);

  if (existing && existing.id !== editing?.id) {
    const replace = await Dialogs.confirm({
      title: s.existsTitle,
      message: s.existsMessage(s.utilities[type], monthLabel(month)),
      okButtonText: s.replace,
      cancelButtonText: s.cancel,
    });
    if (!replace) return;
  }

  const note = String(vm.get('noteText') ?? '').trim();
  // Старата сума в лева остава само ако сумата не е променяна.
  const keepOriginal = editing?.originalAmount != null && editing.amount === amount;

  store.save(
    {
      type,
      month,
      amount,
      paid: !!vm.get('isPaid'),
      ...(note ? { note } : {}),
      ...(keepOriginal
        ? { originalAmount: editing!.originalAmount, originalCurrency: 'BGN' as const }
        : {}),
    },
    editing?.id,
  );
  Frame.topmost().goBack();
}

export async function onDelete() {
  if (!editing) return;
  const s = t();
  const ok = await Dialogs.confirm({
    title: s.deleteTitle,
    message: s.deleteMessage(s.utilities[editing.type], monthLabel(editing.month)),
    okButtonText: s.delete,
    cancelButtonText: s.cancel,
  });
  if (!ok) return;
  store.remove(editing.id);
  Frame.topmost().goBack();
}
