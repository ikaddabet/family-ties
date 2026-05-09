# Family Ties · صِلة الرحم

A small Android app that helps you uphold the Islamic obligation of *Silat al-Rahim* (maintaining ties of kinship) by reminding you who you've been out of touch with the longest, and suggesting one person to call each week.

## Why

> *"Whoever wishes for his provision to be increased and his lifespan to be extended, let him uphold the ties of kinship."* — Bukhari & Muslim

Life gets busy. Aunts, uncles, cousins, and old friends slip down the priority list. This app turns "I should call them sometime" into a single concrete action each week.

## How it works

- Add the people you want to stay in touch with — manually, or imported from your phone contacts.
- Tag each one as **Parent / Child / Sibling / Grandparent / Aunt-Uncle / Cousin / Other family / Friend**.
- The home screen shows one **"Call this week"** suggestion — picked by combining how long it's been since you last called and how close the relation is (parents weighted highest, friends lowest, mirroring the Islamic priority of closest kin first).
- Below that, **all contacts ordered oldest-call-first**, with a colored dot per row:
  - 🟢 called within the past week
  - 🟡 within the past month
  - 🟠 within 3 months
  - 🔴 over 3 months ago, or never
- Tap **Call** → opens the dialer and auto-marks them as called. **Mark as called** logs a call you made elsewhere.
- A **weekly local notification** fires every Friday at 9 AM (the day of Jumu'ah) reminding you to open the app.
- A rotating hadith / Qur'an verse banner sits above the suggestion as a daily reminder.
- Full **English ↔ Arabic** toggle with right-to-left text.

All data is stored locally in SQLite — the app makes no network calls.

## Tech

- React Native + Expo (SDK 54, TypeScript)
- `expo-sqlite` for local storage
- `expo-notifications` for the weekly reminder
- `expo-contacts` for importing from the device address book
- `react-native-safe-area-context` for notch / status-bar handling

## Build

A development APK is produced via [EAS Build](https://docs.expo.dev/build/introduction/) — no Android Studio required.

```bash
npm install
npx eas-cli login
npx eas-cli build --platform android --profile preview
```

Build output is a downloadable `.apk` you can sideload on any Android phone.

For local development with hot reload, install **Expo Go** on your phone, then:

```bash
npx expo start
```

and scan the QR code.

## Project layout

```
src/
  db.ts                     SQLite schema, contacts CRUD, settings KV
  types.ts                  Contact / Relation types and weight table
  suggestions.ts            Urgency scoring & sorting
  notifications.ts          Weekly Friday reminder
  contacts-import.ts        expo-contacts wrapper
  hadith.ts                 Rotating reminders (en + ar)
  theme.ts                  Color palette, spacing
  i18n/
    strings.ts              English + Arabic dictionaries
    context.tsx             Language provider + useLang hook
  components/
    SuggestionCard.tsx      "Call this week" hero card
    ContactRow.tsx          List row with call / edit / urgency dot
    ReminderBanner.tsx      Hadith banner
  screens/
    HomeScreen.tsx          Main screen
    ContactForm.tsx         Add / edit modal
    ContactPicker.tsx       Pick from device contacts
```

## License

Apache 2.0 — see [LICENSE](LICENSE).
