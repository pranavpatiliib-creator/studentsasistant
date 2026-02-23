# System Architecture

```mermaid
flowchart LR
  U[Student/User] --> FE[React Frontend]
  FE --> API[Express REST API]
  API --> CTL[Controllers]
  CTL --> SVC[Domain Services]
  SVC --> AI[AI Service\nOpenAI/Fallback]
  SVC --> PDF[PDF/Converter Services]
  SVC --> ST[Storage Service]
  API --> DB[(MongoDB)]
  ST --> FS[(Local Uploads / Cloud Storage)]
```

## Layered Design
- Presentation Layer: React pages/components
- Application Layer: Express routes/controllers
- Domain Layer: AI, PDF, plagiarism, converter services
- Data Layer: MongoDB models and local file storage

## No-Login Design Choice
- Single-user classroom/project mode
- No account lifecycle complexity
- Faster implementation for academic demos

## Deployment Topology
- Client hosted as static app (Vercel/Netlify/Nginx)
- API server hosted as Node process (Render/Railway/VPS)
- MongoDB Atlas or local MongoDB instance
- Upload folder mounted persistent in production
