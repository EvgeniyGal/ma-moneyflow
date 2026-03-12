## 1. Backend API and Database

- [x] 1.1 Scaffold Express application and configure Vercel serverless entrypoint
- [x] 1.2 Define PostgreSQL schema for users, transactions, categories, tags, join tables, and files
- [x] 1.3 Implement auth endpoints (`POST /auth/register`, `POST /auth/login`) with bcrypt hashing and JWT issuance
- [x] 1.4 Implement transaction endpoints (`GET/POST/PUT/DELETE /transactions`) enforcing per-user ownership
- [x] 1.5 Implement file upload and download endpoints (`POST /files/upload`, `GET /files/:id`) with local storage and authorization checks
- [x] 1.6 Implement analytics endpoints (`GET /analytics/daily`, `/weekly`, `/monthly`) including category breakdown queries

## 2. Mobile App Foundations

- [x] 2.1 Bootstrap React Native project targeting Android and configure required libraries (navigation, gesture handler, reanimated, paper)
- [x] 2.2 Implement navigation structure for auth flow and main app (dashboard, transactions, analytics, settings)
- [x] 2.3 Implement secure token storage and API client using `axios` and `react-native-mmkv`

## 3. Mobile Screens and Flows

- [x] 3.1 Build login and registration screens wired to backend auth endpoints
- [x] 3.2 Build dashboard screen showing recent transactions and key analytics summary
- [x] 3.3 Build transaction list and detail screens, including attachment listing and download
- [x] 3.4 Build add/edit transaction screen with `react-hook-form`, validation, and tag/category selection
- [x] 3.5 Build analytics dashboard with daily/weekly/monthly charts and category breakdowns

## 4. Advanced Features and UX

- [x] 4.1 Implement dark mode and theming across `react-native-paper` components
- [x] 4.2 Add animations and gestures (e.g., pull-to-refresh, swipe to delete) using `react-native-reanimated` and `react-native-gesture-handler`
- [x] 4.3 Implement report export requests (PDF/CSV) and basic UI for triggering downloads
- [x] 4.4 Implement initial budget planning UI and data model hooks for future logic
- [x] 4.5 Implement basic notification hooks for unusual spending (client-side triggers and backend stubs)

## 5. Security, Validation, and Deployment

- [x] 5.1 Add server-side validation for all auth and transaction payloads
- [x] 5.2 Configure basic rate limiting and brute-force protection on auth endpoints
- [x] 5.3 Ensure all production API access is HTTPS-only and document configuration
- [x] 5.4 Configure Vercel project, environment variables, and Neon connection for development and production
- [x] 5.5 Add basic end-to-end tests or manual verification checklist for core flows (auth, CRUD, analytics, attachments)

