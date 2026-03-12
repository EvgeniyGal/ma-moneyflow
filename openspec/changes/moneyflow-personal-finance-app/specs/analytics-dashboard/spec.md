## ADDED Requirements

### Requirement: Daily, weekly, and monthly analytics
The system SHALL provide aggregated income and expense analytics for daily, weekly, and monthly periods.

#### Scenario: Request daily analytics
- **WHEN** a user requests daily analytics for a given date range
- **THEN** the backend SHALL return aggregated income and expense totals per day in that range

#### Scenario: Request weekly analytics
- **WHEN** a user requests weekly analytics for a given date range
- **THEN** the backend SHALL return aggregated income and expense totals per week in that range

#### Scenario: Request monthly analytics
- **WHEN** a user requests monthly analytics for a given date range
- **THEN** the backend SHALL return aggregated income and expense totals per month in that range

### Requirement: Category breakdown
The system SHALL provide category-level breakdowns of income and expenses.

#### Scenario: Request category breakdown
- **WHEN** a user requests a category breakdown for a given period
- **THEN** the backend SHALL return totals grouped by category for that period

