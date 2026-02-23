# UML Diagrams

## 1) Use Case Diagram

```mermaid
flowchart LR
  U((Student))
  U --> UC1[Manage Notes]
  U --> UC2[Generate AI Notes]
  U --> UC3[Solve Assignment]
  U --> UC4[Use PDF Tools]
  U --> UC5[Track Reminders]
  U --> UC6[Plan Exams]
  U --> UC7[Use Calculator]
  U --> UC8[Build Resume]
  U --> UC9[Check Plagiarism]
```

## 2) Class Diagram (Logical)

```mermaid
classDiagram
  class Note {
    +title
    +subject
    +folder
    +filePath
  }
  class GeneratedNote {
    +topic
    +subject
    +language
    +content
  }
  class AssignmentSolution {
    +question
    +questionType
    +solution
    +steps
  }
  class Reminder {
    +title
    +dueDate
    +status
  }
  class ExamPlan {
    +examName
    +examDate
    +revisionTasks
  }
  class ResumeProfile {
    +fullName
    +email
    +template
  }
  class PlagiarismReport {
    +inputText
    +similarityPercent
    +matches
  }
  class DocumentJob {
    +tool
    +status
    +outputFile
  }
```

## 3) Sequence Diagram (AI Notes)

```mermaid
sequenceDiagram
  participant U as User
  participant FE as Frontend
  participant API as Backend API
  participant AI as AI Service
  participant DB as MongoDB

  U->>FE: Enter topic/subject/language
  FE->>API: POST /api/ai-notes/generate
  API->>AI: Generate exam-oriented content
  AI-->>API: Note content
  API->>DB: Save GeneratedNote
  DB-->>API: Saved document
  API-->>FE: JSON response
  FE-->>U: Display generated notes
```
