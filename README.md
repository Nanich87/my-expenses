# Сметки · Bills

Просто мобилно приложение за следене на битовите сметки: вода, ток, парно и топла вода.
Написано на [NativeScript](https://nativescript.org) с чист TypeScript.

A simple mobile app for tracking household utility bills: water, electricity, heating and hot water.
Built with [NativeScript](https://nativescript.org) and plain TypeScript.

[Български](#български) · [English](#english)

---

## Български

### Възможности

- **Табло:** обща сума за годината, сравнение със същия период на миналата година и карта за
  всеки вид сметка с промяната спрямо предходната.
- **История:** графика за последните 12 месеца, суми и средно на месец по години, списък с всички
  сметки.
- **Добавяне и редакция:** вид, месец, сума, „платено“ и бележка.
- **Лева и евро:** сумите отпреди 2026 г. се пазят в лева и се превръщат в евро по курс 1,95583
  за сравнение.
- **Архив:** експорт на всички данни в JSON файл и импорт обратно (обединяване или пълна замяна).
  Засега само за Android.
- **Два езика:** български и английски; превключване от началния екран.
- Данните се пазят само на телефона: без сървър, без регистрация.

### Изисквания

- Node.js (LTS)
- NativeScript CLI: `npm install -g nativescript`
- Android SDK и JDK 17. Проверка: `ns doctor android`
- Приложението е тествано само на Android.

### Стартиране

```bash
npm install          # създава и app/data/seed-rows.ts от примерния файл
ns run android       # компилира и пуска на свързан телефон или емулатор
```

Телефонът може да се свърже и по Wi-Fi (Android 11+): _Developer options → Wireless debugging →
Pair device with pairing code_, после `adb pair IP:ПОРТ КОД` и `adb connect IP:ПОРТ`.

### Начални данни

При първото стартиране приложението зарежда сметките от `app/data/seed-rows.ts`. Този файл
**не се качва в git**, за да останат личните данни локални. След `git clone` той се създава
автоматично от `seed-rows.example.ts` с измислени суми; замени ги със своите, ако искаш.

По-късни промени в този файл не засягат вече инсталирано приложение: то пази данните си отделно.
За прехвърляне на данни използвай експорт/импорт.

### Структура

```
app/
  app.ts, app-root.xml   входна точка
  app.css                стилове
  i18n.ts                преводи (bg/en)
  data/
    types.ts             модел на данните
    store.ts             съхранение (ApplicationSettings)
    seed-data.ts         зареждане на началните данни
    seed-rows.example.ts примерни начални данни
    backup.ts            експорт/импорт чрез файловия избор на Android
  pages/                 екрани: начало, история, добавяне
  utils/format.ts        форматиране на суми и месеци
App_Resources/           иконки, име на приложението, настройки за Android/iOS
```

### Формат на архива

```json
{
  "app": "my-expenses",
  "version": 1,
  "exportedAt": "2026-12-12T10:55:59.508Z",
  "entries": [{ "type": "water", "month": "2026-12", "amount": 4.5, "paid": true }]
}
```

`type` е `water`, `electricity` или `heating`; `amount` е в евро. Незадължителни полета: `note`,
`originalAmount` и `originalCurrency: "BGN"` за сметки, платени в лева.

### Код

```bash
npm run format        # форматира кода (Prettier)
npm run format:check  # проверява форматирането
npm run typecheck     # проверка на типовете (TypeScript)
```

---

## English

### Features

- **Dashboard:** yearly total, comparison with the same period last year, and a card per bill type
  showing the change from the previous bill.
- **History:** chart of the last 12 months, totals and monthly average per year, list of all bills.
- **Add and edit:** type, month, amount, "paid" and a note.
- **BGN and EUR:** amounts before 2026 are stored in BGN and converted to EUR at 1.95583 for
  comparison.
- **Backup:** export all data to a JSON file and import it back (merge or replace all).
  Android only for now.
- **Two languages:** Bulgarian and English; switch from the home screen.
- Data stays on the phone: no server, no sign-up.

### Requirements

- Node.js (LTS)
- NativeScript CLI: `npm install -g nativescript`
- Android SDK and JDK 17. Check with `ns doctor android`
- The app has only been tested on Android.

### Running

```bash
npm install          # also creates app/data/seed-rows.ts from the example file
ns run android       # builds and runs on a connected phone or emulator
```

The phone can also connect over Wi-Fi (Android 11+): _Developer options → Wireless debugging →
Pair device with pairing code_, then `adb pair IP:PORT CODE` and `adb connect IP:PORT`.

### Initial data

On first launch the app loads bills from `app/data/seed-rows.ts`. That file is **not committed**,
so personal data stays local. After `git clone` it is created automatically from
`seed-rows.example.ts`, which contains made-up amounts; replace them with your own if you like.

Later changes to that file do not affect an already installed app, which keeps its data separately.
Use export/import to move data.

### Project structure

```
app/
  app.ts, app-root.xml   entry point
  app.css                styles
  i18n.ts                translations (bg/en)
  data/
    types.ts             data model
    store.ts             storage (ApplicationSettings)
    seed-data.ts         loads the initial data
    seed-rows.example.ts example initial data
    backup.ts            export/import via the Android file picker
  pages/                 screens: home, history, add
  utils/format.ts        formatting of amounts and months
App_Resources/           icons, app name, Android/iOS settings
```

### Backup format

See the JSON example above. `type` is `water`, `electricity` or `heating`; `amount` is in EUR.
Optional fields: `note`, plus `originalAmount` and `originalCurrency: "BGN"` for bills paid in BGN.

### Code

```bash
npm run format        # format the code (Prettier)
npm run format:check  # check formatting
npm run typecheck     # type check (TypeScript)
```

---

## Лиценз · License

[MIT](LICENSE)
