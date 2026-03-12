## ADDED Requirements

### Requirement: Export reports as PDF and CSV
The system SHALL allow users to export financial reports as PDF and CSV files.

#### Scenario: Export report as CSV
- **WHEN** a user requests an export in CSV format for a given period
- **THEN** the backend SHALL generate a CSV file with the relevant transaction data and return it to the client

#### Scenario: Export report as PDF
- **WHEN** a user requests an export in PDF format for a given period
- **THEN** the backend SHALL generate a PDF report summarizing incomes, expenses, and key analytics for that period

