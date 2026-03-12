# MoneyFlow Mobile (React Native)

Android-focused React Native app for MoneyFlow. Uses the backend API for auth, transactions, analytics, and files.

## Setup

1. **Create native project** (if not already present):
   ```bash
   npx @react-native-community/cli init MoneyFlow --directory . --skip-install
   ```
   Then replace/copy `App.tsx`, `index.js`, and merge `package.json` dependencies, or keep this folder as-is and run from repo root after installing.

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run Android**:
   ```bash
   npm run android
   ```

Set `API_BASE_URL` (e.g. in a `.env` or build config) to your backend URL. Production must use HTTPS.

## Features

- **Auth**: Login / Register screens wired to `POST /auth/login` and `/auth/register`; JWT stored with react-native-mmkv.
- **Dashboard**: Recent transactions and summary; fetches analytics daily/weekly/monthly.
- **Transactions**: List (pull-to-refresh, delete), detail, add/edit with react-hook-form.
- **Analytics**: Daily/weekly/monthly segments and line chart (react-native-chart-kit).
- **Settings**: Dark mode toggle, export/budget/notification entry points, sign out.
- **Theme**: react-native-paper with light/dark themes.
