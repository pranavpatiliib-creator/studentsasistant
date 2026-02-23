# API Documentation

Base URL: `http://localhost:5000/api`

## Machine-Readable API Artifacts

- OpenAPI 3.0 spec: `docs/api/openapi.yaml`
- Postman collection: `docs/api/StudentTools.postman_collection.json`

## Health
- `GET /health`

## Root
- `GET /api/`

## Document & PDF Tools
- `POST /api/documents/tool/:tool`
  - Multipart field: `files`
  - `:tool` values:
    - `word-to-pdf`
    - `pdf-to-word`
    - `excel-to-pdf`
    - `ppt-to-pdf`
    - `image-to-pdf`
    - `compress`
    - `merge`
    - `split`
    - `lock`
    - `unlock`
- `GET /api/documents/jobs/:id`

## Notes Organizer
- `POST /api/notes/folders`
- `GET /api/notes/folders`
- `POST /api/notes/upload` (multipart: `file`)
- `GET /api/notes`
- `GET /api/notes/search?q=term`
- `GET /api/notes/download/:id`

## AI Notes Generator
- `POST /api/ai-notes/generate`
  - Body: `{ topic, subject, language: "en|mr", examFocus }`
- `GET /api/ai-notes`
- `GET /api/ai-notes/export/:id`

## Assignment Solver
- `POST /api/assignments/solve`
  - Body: `{ question, subject, questionType, language, format }`
- `GET /api/assignments`
- `GET /api/assignments/download/:id`

## Assignment Reminder
- `POST /api/reminders`
- `GET /api/reminders`
- `PATCH /api/reminders/:id/status`
- `DELETE /api/reminders/:id`

## Exam Planner
- `POST /api/exam-plans`
- `GET /api/exam-plans`
- `PATCH /api/exam-plans/:planId/tasks/:taskId`
- `DELETE /api/exam-plans/:id`

## Scientific Calculator
- `POST /api/calculator`
  - Body: `{ expression }`

## Resume Builder
- `POST /api/resumes`
- `GET /api/resumes`
- `GET /api/resumes/export/:id`

## Plagiarism Checker
- `POST /api/plagiarism/check`
  - Body: `{ text }`
- `GET /api/plagiarism`
- `GET /api/plagiarism/download/:id`

## Error Format

```json
{
  "message": "Validation or runtime error",
  "stack": "available in non-production"
}
```

## Sample Request: AI Notes

```http
POST /api/ai-notes/generate
Content-Type: application/json

{
  "topic": "Thermodynamics First Law",
  "subject": "Mechanical Engineering",
  "language": "en",
  "examFocus": "Semester 4 Exam"
}
```

## Sample Response

```json
{
  "_id": "65f...",
  "topic": "Thermodynamics First Law",
  "subject": "Mechanical Engineering",
  "language": "en",
  "examFocus": "Semester 4 Exam",
  "content": "...",
  "createdAt": "...",
  "updatedAt": "..."
}
```
