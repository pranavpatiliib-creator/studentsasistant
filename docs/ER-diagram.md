# ER Diagram

```mermaid
erDiagram
  NOTE_FOLDER ||--o{ NOTE : contains
  NOTE {
    string title
    string subject
    string folder
    string filePath
    string originalName
    string storageType
    date createdAt
  }
  NOTE_FOLDER {
    string name
    string subject
    string description
  }

  GENERATED_NOTE {
    string topic
    string subject
    string language
    string examFocus
    string content
    string pdfPath
  }

  ASSIGNMENT_SOLUTION {
    string question
    string subject
    string questionType
    string language
    string format
    string solution
    string disclaimer
  }

  REMINDER {
    string title
    string subject
    date dueDate
    date notifyAt
    string status
    string priority
  }

  EXAM_PLAN ||--o{ REVISION_TASK : includes
  EXAM_PLAN {
    string examName
    string subject
    date examDate
    number alertOffsetHours
  }
  REVISION_TASK {
    date date
    string topic
    string status
  }

  RESUME_PROFILE {
    string fullName
    string email
    string phone
    string template
    string pdfPath
  }

  PLAGIARISM_REPORT ||--o{ MATCH : has
  PLAGIARISM_REPORT {
    string inputText
    number similarityPercent
    string reportPath
  }
  MATCH {
    string source
    string matchedText
    number startIndex
    number endIndex
  }

  DOCUMENT_JOB {
    string tool
    string status
    string outputFile
    string error
  }
```
