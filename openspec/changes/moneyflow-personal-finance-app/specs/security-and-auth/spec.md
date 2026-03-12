## ADDED Requirements

### Requirement: Secure password storage
The system SHALL hash all user passwords using a strong one-way hashing algorithm before storage.

#### Scenario: Store new password
- **WHEN** a user registers or changes their password
- **THEN** the backend SHALL store only the hashed password and SHALL NOT store the plaintext password

### Requirement: HTTPS-only API communication
The system SHALL expose all API endpoints over HTTPS.

#### Scenario: API access
- **WHEN** the mobile app calls any backend endpoint
- **THEN** the request SHALL use HTTPS and the backend SHALL reject insecure HTTP traffic in production

### Requirement: Secure token storage on device
The system SHALL store JWTs using secure device storage.

#### Scenario: Persist JWT in client
- **WHEN** a login request succeeds and returns a token
- **THEN** the app SHALL persist the token using `react-native-mmkv` or equivalent secure storage

