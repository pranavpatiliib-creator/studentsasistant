# AI-Powered Student Tools Assistant

AI-Powered Student Tools Assistant is a full-stack web application for students that combines document tools, study support, assignment help, planning modules, and productivity utilities in one platform.

This implementation is intentionally **no-login** and optimized for college mini-project/final-year presentation with clean folder structure, modular API design, and complete system documentation.

## Modules Implemented

1. Document & PDF Tools
- Word to PDF, PDF to Word
- Excel/PPT to PDF
- Image to PDF
- PDF compressor
- Merge, split, lock, unlock PDF

2. Notes Organizer
- Subject-wise folders
- Upload/search/download notes
- Local/cloud-ready storage abstraction

3. AI Notes Generator
- Topic + subject input
- English/Marathi support
- Structured exam-oriented output
- Save and export notes as PDF

4. Assignment Solver (AI Tutor)
- Theory, numerical, programming prompts
- Step-by-step answers
- Short/detailed formats
- Language selection
- Downloadable solution + integrity disclaimer

5. Assignment Reminder
- Deadline tracking
- Task status updates

6. Exam Planner
- Exam schedule management
- Revision task planning
- Alert offset model

7. Scientific Calculator
- Trigonometric and logarithmic functions
- Engineering-friendly expression evaluation

8. Resume Builder
- Template-based resume profile
- PDF export

9. Plagiarism Checker (Basic)
- Text analysis
- Similarity percentage
- Matched snippet highlights
- Downloadable report

## Project Structure

```text
student-tools-assistant/
+-- client/
¦   +-- public/
¦   +-- src/
¦       +-- components/
¦       +-- pages/
¦       ¦   +-- Dashboard/
¦       ¦   +-- Notes/
¦       ¦   +-- Assignment/
¦       ¦   +-- Tools/
¦       ¦   +-- Planner/
¦       ¦   +-- Resume/
¦       ¦   +-- Plagiarism/
¦       +-- services/
¦       +-- styles/
¦       +-- utils/
+-- server/
¦   +-- config/
¦   +-- controllers/
¦   +-- middleware/
¦   +-- models/
¦   +-- routes/
¦   +-- services/
¦   ¦   +-- ai/
¦   ¦   +-- pdf/
¦   ¦   +-- converters/
¦   ¦   +-- plagiarism/
¦   ¦   +-- storage/
¦   +-- uploads/
¦   +-- utils/
¦   +-- server.js
+-- docs/
+-- .env.example
+-- package.json
```

## Technology Stack

- Frontend: React + Vite + CSS
- Backend: Node.js + Express
- Database: MongoDB (Mongoose)
- File Storage: Local upload folder (cloud abstraction supported)
- AI Integration: OpenAI API with offline-safe fallback generation

## Quick Start

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure environment

```bash
copy .env.example .env
```

Update `.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_tools_assistant
OPENAI_API_KEY=your_key_here
STORAGE_MODE=local
```

### 3. Run application

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Documentation Index

- Project overview: `docs/PROJECT_OVERVIEW.md`
- Requirements: `docs/FUNCTIONAL_REQUIREMENTS.md`, `docs/NON_FUNCTIONAL_REQUIREMENTS.md`
- System design: `docs/Architecture.md`, `docs/ER-diagram.md`, `docs/DFD.md`, `docs/diagrams/UML.md`
- Database schema: `docs/DATABASE_SCHEMA.md`
- API docs: `docs/api/API_DOCUMENTATION.md`
- OpenAPI spec: `docs/api/openapi.yaml`
- Postman collection: `docs/api/StudentTools.postman_collection.json`
- Security: `docs/security/SECURITY_IMPLEMENTATION.md`
- Deployment: `docs/deployment/DEPLOYMENT_GUIDE.md`
- Testing: `docs/testing/TESTING_STRATEGY.md`
- Maintenance: `docs/maintenance/MAINTENANCE_PLAN.md`
- Future scope: `docs/FUTURE_SCOPE.md`
- Implementation plan: `docs/IMPLEMENTATION_PLAN.md`
- Conclusion: `docs/CONCLUSION.md`

## Notes

- Current document conversion/compression/lock operations are scaffolded service placeholders for mini-project readiness and can be replaced with production libraries (LibreOffice, qpdf, Ghostscript, cloud OCR services) without changing API contracts.
- No login/auth module is included by design as requested.
