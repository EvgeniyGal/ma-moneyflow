## ADDED Requirements

### Requirement: Authentication screens
The system SHALL provide login and registration screens that allow users to authenticate with the backend.

#### Scenario: Successful login from mobile
- **WHEN** a user enters valid credentials on the login screen and submits
- **THEN** the app SHALL receive a JWT from the backend and store it for subsequent requests

### Requirement: Dashboard screen
The system SHALL provide a dashboard screen that summarizes recent transactions and key analytics.

#### Scenario: View dashboard
- **WHEN** an authenticated user opens the dashboard
- **THEN** the app SHALL display recent transactions and high-level analytics according to the TRD

### Requirement: Transaction list and detail screens
The system SHALL provide screens to list transactions and view transaction details.

#### Scenario: View transaction list
- **WHEN** an authenticated user opens the transaction list
- **THEN** the app SHALL display the user’s transactions with key fields (type, amount, date, category)

#### Scenario: View transaction details
- **WHEN** a user selects a transaction from the list
- **THEN** the app SHALL display full transaction details, including any attachments

