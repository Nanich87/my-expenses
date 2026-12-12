# Bills

[![Build](https://github.com/Nanich87/my-expenses/actions/workflows/build.yml/badge.svg)](https://github.com/Nanich87/my-expenses/actions/workflows/build.yml)

[Български](README.bg.md) · **English**

A simple mobile app for tracking household utility bills: water, electricity, heating and hot water.
Built with [NativeScript](https://nativescript.org) and plain TypeScript.

## Features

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

## Requirements

- Node.js 26 (LTS), see `.nvmrc`
- NativeScript CLI: `npm install -g nativescript`
- Android SDK and JDK 17. Check with `ns doctor android`
- The app has only been tested on Android.

## Running

```bash
npm install          # also creates app/data/seed-rows.ts from the example file
ns run android       # builds and runs on a connected phone or emulator
```

The phone can also connect over Wi-Fi (Android 11+): _Developer options → Wireless debugging →
Pair device with pairing code_, then `adb pair IP:PORT CODE` and `adb connect IP:PORT`.

## Initial data

On first launch the app loads bills from `app/data/seed-rows.ts`. That file is **not committed**,
so personal data stays local. After `git clone` it is created automatically from
`seed-rows.example.ts`, which contains made-up amounts; replace them with your own if you like.

Later changes to that file do not affect an already installed app, which keeps its data separately.
Use export/import to move data.

## Project structure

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

## Backup format

```json
{
  "app": "my-expenses",
  "version": 1,
  "exportedAt": "2026-12-12T10:55:59.508Z",
  "entries": [{ "type": "water", "month": "2026-12", "amount": 4.5, "paid": true }]
}
```

`type` is `water`, `electricity` or `heating`; `amount` is in EUR.
Optional fields: `note`, plus `originalAmount` and `originalCurrency: "BGN"` for bills paid in BGN.

## Code

```bash
npm run format        # format the code (Prettier)
npm run format:check  # check formatting
npm run typecheck     # type check (TypeScript)
```

On every push and pull request, GitHub Actions checks formatting and types and builds the APK.
Download the APK from the run's page (_Artifacts_).

## License

[MIT](LICENSE)
