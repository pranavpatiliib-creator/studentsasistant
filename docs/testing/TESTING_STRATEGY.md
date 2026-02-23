# Testing Strategy

## Testing Levels

1. Unit Testing
- Service functions (AI fallback, calculator parser, plagiarism scorer)
- Utility helpers

2. Integration Testing
- Controller + route behavior with test database
- File upload/download flows

3. End-to-End Testing
- User scenarios across dashboard modules
- Download/export workflows

4. Non-Functional Testing
- Performance smoke tests for key endpoints
- Basic security testing for upload/input abuse

## Suggested Tools
- Jest + Supertest for backend
- React Testing Library for frontend
- Playwright/Cypress for E2E

## Sample Test Cases

- Notes upload stores metadata and file path
- AI notes generation persists response for both `en` and `mr`
- Assignment solver returns disclaimer always
- Reminder status patch transitions correctly
- Calculator evaluates `sin`, `cos`, `log`, `sqrt`
- Resume export returns downloadable PDF
- Plagiarism endpoint returns similarity with matches array

## Acceptance Criteria
- All major endpoints return expected status codes
- Zero unhandled exceptions in normal flows
- Core UI pages render and perform API calls successfully
