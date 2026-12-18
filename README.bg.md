<div align="center">
  <img src="docs/images/icon.png" alt="Сметки" width="112" />

  <h1>Сметки</h1>

  <p>Просто мобилно приложение за следене на битовите сметки:<br />вода, ток, парно и топла вода, мобилни услуги. Написано на NativeScript с чист TypeScript.</p>

<a href="README.bg.md"><img src="https://img.shields.io/badge/%D0%91%D1%8A%D0%BB%D0%B3%D0%B0%D1%80%D1%81%D0%BA%D0%B8-2b7de9?style=for-the-badge" alt="Български" /></a>
<a href="README.md"><img src="https://img.shields.io/badge/English-6b7685?style=for-the-badge" alt="English" /></a>

  <br />
  <br />

<a href="https://github.com/Nanich87/my-expenses/actions/workflows/build.yml"><img src="https://github.com/Nanich87/my-expenses/actions/workflows/build.yml/badge.svg" alt="Build" /></a>
<img src="https://img.shields.io/badge/NativeScript-9-65adf1?logo=nativescript&logoColor=white" alt="NativeScript 9" />
<img src="https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white" alt="TypeScript" />
<img src="https://img.shields.io/badge/Android-34a853?logo=android&logoColor=white" alt="Android" />
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-f0a500" alt="MIT License" /></a>
</div>

## Снимки от екрана

|                                  Табло                                   |                                    История                                    |                                  Нова сметка                                  |
| :----------------------------------------------------------------------: | :---------------------------------------------------------------------------: | :---------------------------------------------------------------------------: |
| <img src="docs/images/screenshot-bg-home.png" alt="Табло" width="250" /> | <img src="docs/images/screenshot-bg-history.png" alt="История" width="250" /> | <img src="docs/images/screenshot-bg-add.png" alt="Нова сметка" width="250" /> |

## Възможности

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

## Изисквания

- Node.js 26 (LTS), виж `.nvmrc`
- NativeScript CLI: `npm install -g nativescript`
- Android SDK и JDK 17. Проверка: `ns doctor android`
- Приложението е тествано само на Android.

## Стартиране

```bash
npm install          # създава и app/data/seed-rows.ts от примерния файл
ns run android       # компилира и пуска на свързан телефон или емулатор
```

Телефонът може да се свърже и по Wi-Fi (Android 11+): _Developer options → Wireless debugging →
Pair device with pairing code_, после `adb pair IP:ПОРТ КОД` и `adb connect IP:ПОРТ`.

## Начални данни

При първото стартиране приложението зарежда сметките от `app/data/seed-rows.ts`. Този файл
**не се качва в git**, за да останат личните данни локални. След `git clone` той се създава
автоматично от `seed-rows.example.ts` с измислени суми; замени ги със своите, ако искаш.

По-късни промени в този файл не засягат вече инсталирано приложение: то пази данните си отделно.
За прехвърляне на данни използвай експорт/импорт.

## Структура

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

## Формат на архива

```json
{
  "app": "my-expenses",
  "version": 1,
  "exportedAt": "2026-12-12T10:55:59.508Z",
  "entries": [{ "type": "water", "month": "2026-12", "amount": 4.5, "paid": true }]
}
```

`type` е `water`, `electricity`, `heating` или `mobile`; `amount` е в евро. Незадължителни полета: `note`,
`originalAmount` и `originalCurrency: "BGN"` за сметки, платени в лева.

## Код

```bash
npm run format        # форматира кода (Prettier)
npm run format:check  # проверява форматирането
npm run typecheck     # проверка на типовете (TypeScript)
```

При всеки push и pull request GitHub Actions проверява форматирането и типовете и компилира APK.
Готовият APK се изтегля от страницата на съответното изпълнение (_Artifacts_).

## Издания (releases)

Качването на таг с версия компилира подписан release APK и го публикува като GitHub Release:

```bash
git tag v1.0.0
git push origin v1.0.0
```

Тагът задава версията на приложението (`v1.2.3` → versionName `1.2.3`, versionCode `10203`).
Release версиите тръгват без начални данни.

Подписването използва тези secrets на хранилището (_Settings → Secrets and variables → Actions_):

| Secret                      | Стойност                            |
| --------------------------- | ----------------------------------- |
| `ANDROID_KEYSTORE_BASE64`   | файлът с ключа, `base64 -w0 my.jks` |
| `ANDROID_KEYSTORE_PASSWORD` | парола на keystore файла            |
| `ANDROID_KEY_ALIAS`         | име (alias) на ключа                |
| `ANDROID_KEY_PASSWORD`      | парола на ключа                     |

## Лиценз

[MIT](LICENSE)
