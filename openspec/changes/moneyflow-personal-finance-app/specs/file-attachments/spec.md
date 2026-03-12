## ADDED Requirements

### Requirement: Attach files to transactions
The system SHALL allow a user to attach one or more files (bills, receipts, invoices) to a transaction.

#### Scenario: Successful file attachment
- **WHEN** a user uploads a supported file for a transaction they own
- **THEN** the backend SHALL store the file metadata and link it to the transaction

### Requirement: Download attached files
The system SHALL allow a user to download previously attached files for their transactions.

#### Scenario: Successful file download
- **WHEN** a user requests an attached file for a transaction they own
- **THEN** the backend SHALL return the stored file content if the user is authorized

