## ADDED Requirements

### Requirement: User authentication with email and password
The system SHALL allow a user to register and authenticate using an email address and password.

#### Scenario: Successful registration
- **WHEN** a visitor submits a valid email and password on the registration screen
- **THEN** the backend SHALL create a new user record and return a success response

#### Scenario: Successful login
- **WHEN** a user submits a valid email and password on the login screen
- **THEN** the backend SHALL verify the credentials and return a JWT for the user

#### Scenario: Invalid credentials
- **WHEN** a user submits an incorrect email or password
- **THEN** the backend SHALL return an authentication error without revealing which field is incorrect

### Requirement: JWT-based session management
The system SHALL use JSON Web Tokens (JWT) to authorize access to protected API endpoints.

#### Scenario: Access with valid token
- **WHEN** a request to a protected endpoint includes a valid JWT in the Authorization header
- **THEN** the backend SHALL authorize the request using the user information in the token

#### Scenario: Access without token
- **WHEN** a request to a protected endpoint does not include a JWT
- **THEN** the backend SHALL reject the request with an authorization error

#### Scenario: Access with invalid token
- **WHEN** a request to a protected endpoint includes an invalid or expired JWT
- **THEN** the backend SHALL reject the request and SHALL NOT process the protected operation

