## Why

MoneyFlow aims to provide a modern, mobile-first way for individuals and families to track incomes and expenses, understand spending patterns, and plan budgets. Today, many users rely on spreadsheets or fragmented tools that lack rich analytics, file attachments (for receipts/invoices), and seamless cloud-backed syncing, especially on Android.

## What Changes

- Introduce a new MoneyFlow Android application built with React Native for tracking personal incomes and expenditures.
- Implement a Node.js (Express) backend with a Neon PostgreSQL database to store users, transactions, categories, tags, and attached files.
- Provide secure email/password authentication with JWT-based session management and safe token storage on the device.
- Support full CRUD operations for transactions, including type (income/expense), amount, currency, quantity, date/time, description, category, and tags.
- Allow users to upload and retrieve file attachments (bills, receipts, invoices) stored on backend local file storage.
- Expose REST API endpoints for auth, transactions, files, and analytics, suitable for the mobile client and future integrations.
- Deliver daily/weekly/monthly analytics and category breakdown visualizations via pie, line, and bar charts in the mobile app.
- Implement modern, animated, gesture-friendly UI with dark mode support using the specified React Native libraries.
- Deploy the backend as serverless functions on Vercel, connected to Neon PostgreSQL, with configuration via environment variables.
- Add security controls including password hashing (bcrypt), HTTPS-only APIs, client/server validation, and basic rate limiting / brute-force protection.
- Plan for advanced features such as exportable reports, multi-currency support, budgeting tools, AI insights, recurring transactions, cloud backup, family/shared budgets, and smart notifications.

## Capabilities

### New Capabilities

- `user-accounts`: Email/password registration and login, JWT issuance, and secure session handling for MoneyFlow users.
- `transactions-crud`: Creation, listing, editing, and deletion of income/expense transactions with all required fields (type, amount, currency, quantity, date/time, description, category, tags).
- `file-attachments`: Uploading, associating, storing, and retrieving files (bills, receipts, invoices) linked to transactions using backend local storage.
- `analytics-dashboard`: Aggregated daily/weekly/monthly analytics and category breakdowns exposed via REST endpoints and visualized as pie, line, and bar charts in the mobile app.
- `mobile-ui-screens`: React Native screens for login, registration, dashboard, transaction list, transaction details, add transaction, analytics dashboard, and settings, following the TRD’s UI requirements.
- `security-and-auth`: End-to-end security, including bcrypt password hashing, HTTPS-only APIs, JWT validation, secure token storage with `react-native-mmkv`, input validation, and basic rate limiting/brute-force protection.
- `reporting-and-export`: Generating and exporting financial summaries as PDF and CSV for users to share or archive.
- `budget-planning-and-notifications`: Budget setup and tracking, recurring transactions, AI spending insights, cloud backup/sync, shared family budgets, and smart notifications for unusual spending.

### Modified Capabilities

- _None._ This is a new project; there are no existing capabilities whose requirements are being changed.

## Impact

- **Backend**: New Node.js/Express service, database schema (users, transactions, categories, tags, files), file storage integration, analytics computations, and REST endpoints for auth, transactions, files, and analytics.
- **Database**: Neon PostgreSQL schema and migrations to support the TRD-defined tables and fields, including indexes and relationships needed for analytics and querying.
- **Mobile App**: New React Native Android client using `react-navigation`, `zustand`, `react-native-paper`, `react-native-reanimated`, `react-native-gesture-handler`, chart libraries, storage, networking, form handling, and file pickers.
- **Infrastructure**: Vercel deployment configuration for serverless functions, connection management for Neon, and environment variable management.
- **Security & Compliance**: Authentication flows, password hashing, token handling, HTTPS enforcement, validation, and protective measures against brute-force and abuse.

