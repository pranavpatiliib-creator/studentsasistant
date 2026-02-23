# Data Flow Diagram (DFD)

```mermaid
flowchart TD
  A[User Input] --> B[Frontend Forms]
  B --> C[REST API Request]
  C --> D[Route Validation]
  D --> E[Controller Logic]
  E --> F[Domain Services]
  F --> G[(MongoDB)]
  F --> H[(File Storage)]
  F --> I[AI Provider]
  G --> J[API Response]
  H --> J
  I --> J
  J --> K[Frontend Rendering/Download]
```

## DFD Levels
- Level 0: Student interacts with one integrated platform
- Level 1: Requests split into module services (notes, assignment, PDF, planner)
- Level 2: Services interact with DB/files/AI and return processed outputs
