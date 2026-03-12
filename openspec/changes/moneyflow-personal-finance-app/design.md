## Context

MoneyFlow is a new Android-focused personal finance app built with React Native and backed by a Node.js/Express REST API using Neon PostgreSQL. The system must handle user authentication, transaction management with attachments, analytics, and a modern mobile UI while running the backend on Vercel serverless infrastructure.

The current state is greenfield: there is no existing codebase or data model to migrate. Constraints include: using the libraries and architecture defined in the TRD, keeping the backend stateless and suitable for serverless deployment, and designing a schema that supports analytics and future extensions (budgeting, AI insights, shared budgets).

Stakeholders include end-users (individuals and families managing finances), mobile developers, backend developers, and operators responsible for Vercel/Neon configuration and security.

## Goals / Non-Goals

**Goals:**

- Define the backend architecture (Express, routing, middleware, data access) and how it interacts with Neon PostgreSQL.
- Specify the database schema and relationships for users, transactions, categories, tags, and files in a way that supports analytics queries.
- Describe the REST API surface for auth, transactions, files, and analytics as required by the TRD.
- Outline the React Native application structure: navigation, state management, screen responsibilities, and integration with the backend.
- Ensure the design incorporates authentication, security, validation, and file handling patterns appropriate for mobile clients and serverless backends.
- Plan for extensibility toward additional TRD features like reporting, budgeting, AI insights, recurring transactions, and notifications.

**Non-Goals:**

- Detailed component-by-component UI mockups or pixel-perfect design (these belong in design assets rather than this document).
- Implementation-level details for each React Native component or each Express route handler.
- Deep operational topics like observability stacks or full SRE playbooks beyond what’s needed for initial deployment.

## Decisions

1. **Backend framework and structure**
   - Use Express on Node.js with a modular routing structure: `/auth`, `/transactions`, `/files`, `/analytics`.
   - Adopt a layered approach: route handlers → service layer (business logic) → data access layer (Drizzle ORM queries) to keep concerns separated and testable.
   - Configure the app for Vercel serverless by exposing handler functions compatible with Vercel’s Node runtime (e.g., using a lightweight adapter or Vercel’s Express compatibility patterns).

2. **Database schema and access**
   - Model core tables: `users`, `transactions`, `categories`, `tags`, `transaction_tags` (join table), and `files`.
   - Store monetary values as integers in the smallest currency unit (e.g., cents) with a separate `currency` field to avoid floating-point issues.
   - Use `created_at` / `updated_at` timestamps on key tables and a `type` field on transactions (`income` | `expense`) to power analytics.
   - Use Drizzle ORM with Neon PostgreSQL (via the appropriate Drizzle Neon driver) as the primary data access layer, configured for serverless-friendly connection management.

3. **Authentication and security**
   - Implement email/password registration and login endpoints that hash passwords with bcrypt and validate input on both server and client.
   - Issue short-lived JWTs signed with a secret stored in Vercel environment variables; include the user ID and any minimal claims required.
   - On the client, store JWTs in `react-native-mmkv` and attach them in the `Authorization: Bearer <token>` header for all authenticated requests.
   - Add basic rate limiting on auth endpoints and lockouts after repeated failed login attempts to reduce brute-force risk.

4. **File attachments**
   - Accept file uploads via multipart/form-data to a `/files/upload` endpoint, authenticated by JWT.
   - Store metadata (id, user_id, transaction_id, filename, mime_type, size, created_at) in the `files` table, and persist file bytes on local disk or a mount accessible to the serverless runtime (or a future object store if required).
   - Expose `/files/:id` for secure, authenticated retrieval with authorization checks ensuring only the owning user can access the file.

5. **Analytics computation**
   - Provide `/analytics/daily`, `/analytics/weekly`, and `/analytics/monthly` endpoints that aggregate transaction totals grouped by time buckets and/or categories.
   - Use SQL aggregation queries (SUM over amounts, grouped by date and type) with appropriate indexes to keep responses fast.
   - Return data in a chart-friendly format (labels + series) to minimize transformation work in the React Native app.

6. **Mobile app architecture**
   - Use `react-navigation` with a stack or nested navigators to handle auth flows (login/register) and the main app screens (dashboard, transaction list/details, analytics, settings).
   - Manage global app state (user session, selected filters, cached analytics) with `zustand`, and use local component state for screen-specific UI.
   - Use `axios` for HTTP requests, wrapping it with an API client that automatically injects the JWT and handles basic error normalization.
   - Use `react-hook-form` for forms on login, registration, and transaction creation/editing, integrating validation with server-side rules where needed.

7. **UI and UX**
   - Build UI primitives using `react-native-paper` components (buttons, inputs, lists, dialogs) and apply them consistently across screens.
   - Use `react-native-reanimated` and `react-native-gesture-handler` to add smooth interactions (e.g., swiping to delete transactions, pull-to-refresh, animated chart transitions).
   - Implement chart views using `react-native-chart-kit` and/or `victory-native` based on which best fits the analytics data shapes.
   - Support dark mode via a theme system shared between `react-native-paper` and custom components.

8. **Deployment and configuration**
   - Deploy the backend as Vercel serverless functions with environment variables (`DATABASE_URL`, `JWT_SECRET`, rate limiting configuration, etc.) managed via the Vercel dashboard.
   - Point the backend to Neon PostgreSQL using a Neon-provided connection string tuned for serverless usage.
   - Configure separate environments (e.g., development, staging, production) by using distinct Vercel projects or environment variable sets.

## Risks / Trade-offs

- **Serverless cold starts and latency** → Vercel functions + Neon can introduce cold-start delays for infrequently used routes; mitigate by keeping handlers lean, avoiding heavyweight global initialization, and monitoring latency.
- **Analytics query performance** → Aggregations over many transactions can become slow; mitigate with appropriate indexes, limiting time ranges, and caching common queries if needed.
- **File storage on local disk** → Local file storage may not be ideal for fully serverless or horizontally scaled environments; start simple with local storage but design the file layer so it can be swapped to an object store (e.g., S3/R2) later.
- **Mobile offline behavior** → The current design assumes connectivity for most operations; offline-first behavior is out of scope but should be considered if user needs evolve.
- **Security configuration errors** → Misconfigured JWT secrets, CORS, or HTTPS enforcement could create vulnerabilities; mitigate with clear configuration defaults, environment validation, and tests around auth flows.

