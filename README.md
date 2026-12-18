<div align="center">
  <img src="docs/images/icon.png" alt="Bills" width="112" />

  <h1>Bills</h1>

  <p>A simple mobile app for tracking household utility bills:<br />water, electricity, heating and hot water, mobile services. Built with NativeScript and plain TypeScript.</p>

<a href="README.bg.md"><img src="https://img.shields.io/badge/%D0%91%D1%8A%D0%BB%D0%B3%D0%B0%D1%80%D1%81%D0%BA%D0%B8-6b7685?style=for-the-badge" alt="Български" /></a>
<a href="README.md"><img src="https://img.shields.io/badge/English-2b7de9?style=for-the-badge" alt="English" /></a>

  <br />
  <br />

<a href="https://github.com/Nanich87/my-expenses/actions/workflows/build.yml"><img src="https://github.com/Nanich87/my-expenses/actions/workflows/build.yml/badge.svg" alt="Build" /></a>
<img src="https://img.shields.io/badge/NativeScript-9-65adf1?logo=nativescript&logoColor=white" alt="NativeScript 9" />
<img src="https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white" alt="TypeScript" />
<img src="https://img.shields.io/badge/Android-34a853?logo=android&logoColor=white" alt="Android" />
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-f0a500" alt="MIT License" /></a>
</div>

## Screenshots

|                                  Dashboard                                   |                                    History                                    |                                  New bill                                  |
| :--------------------------------------------------------------------------: | :---------------------------------------------------------------------------: | :------------------------------------------------------------------------: |
| <img src="docs/images/screenshot-en-home.png" alt="Dashboard" width="250" /> | <img src="docs/images/screenshot-en-history.png" alt="History" width="250" /> | <img src="docs/images/screenshot-en-add.png" alt="New bill" width="250" /> |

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

`type` is `water`, `electricity`, `heating` or `mobile`; `amount` is in EUR.
Optional fields: `note`, plus `originalAmount` and `originalCurrency: "BGN"` for bills paid in BGN.

## Code

```bash
npm run format        # format the code (Prettier)
npm run format:check  # check formatting
npm run typecheck     # type check (TypeScript)
```

On every push and pull request, GitHub Actions checks formatting and types and builds the APK.
Download the APK from the run's page (_Artifacts_).

## Releases

Pushing a version tag builds a signed release APK and publishes it as a GitHub Release:

```bash
git tag v1.0.0
git push origin v1.0.0
```

The tag sets the app version (`v1.2.3` → versionName `1.2.3`, versionCode `10203`). Release builds
start with no initial data.

Signing uses these repository secrets (_Settings → Secrets and variables → Actions_):

| Secret                      | Value                                  |
| --------------------------- | -------------------------------------- |
| `ANDROID_KEYSTORE_BASE64`   | the keystore file, `base64 -w0 my.jks` |
| `ANDROID_KEYSTORE_PASSWORD` | keystore password                      |
| `ANDROID_KEY_ALIAS`         | key alias                              |
| `ANDROID_KEY_PASSWORD`      | key password                           |

## License

[MIT](LICENSE)
