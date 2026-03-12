## ADDED Requirements

### Requirement: Create transaction
The system SHALL allow a user to create a transaction with type, amount, currency, date and time, description, category, and optional quantity and tags.

#### Scenario: Successful transaction creation
- **WHEN** a user submits all required transaction fields with valid values
- **THEN** the backend SHALL create a new transaction record linked to the user

### Requirement: List transactions
The system SHALL allow a user to retrieve a list of their transactions.

#### Scenario: List all user transactions
- **WHEN** a user requests the transactions list without filters
- **THEN** the backend SHALL return all transactions that belong to that user

### Requirement: Update transaction
The system SHALL allow a user to update an existing transaction they own.

#### Scenario: Successful transaction update
- **WHEN** a user submits changed fields for an existing transaction they own
- **THEN** the backend SHALL persist the changes and return the updated transaction

### Requirement: Delete transaction
The system SHALL allow a user to delete a transaction they own.

#### Scenario: Successful transaction deletion
- **WHEN** a user requests deletion of a transaction they own
- **THEN** the backend SHALL remove the transaction from the list of active transactions

