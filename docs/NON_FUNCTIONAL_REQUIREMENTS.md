# Non-Functional Requirements

## Performance
- API response target: < 2 seconds for common operations
- Asynchronous processing for heavy document jobs

## Scalability
- Modular services and controllers
- Replaceable storage and AI layers

## Security
- Secure headers using Helmet
- File upload limits and validation
- Input validation and centralized error handling

## Reliability
- Structured exception handling
- Health check endpoint
- Persistent storage via MongoDB

## Maintainability
- Separation of concerns (routes/controllers/services/models)
- Consistent naming and modular folders
- Dedicated docs for deployment/testing/maintenance

## Availability
- Cloud deployment compatible (Render/Railway/VPS)
- Stateless API with DB persistence

## Usability
- Mobile-responsive frontend
- Single dashboard navigation
- Simple forms and clear statuses

## Compatibility
- Modern Chromium/Firefox/Edge browsers
- Node.js 20+ runtime recommended
