# Database Schema

## Database
- MongoDB
- Collections follow module boundaries

## Collections

### `notes`
- `_id` ObjectId
- `title` String (required)
- `subject` String (required)
- `folder` String
- `tags` String[]
- `filePath` String (required)
- `originalName` String
- `mimeType` String
- `storageType` Enum(`local`,`cloud`)
- `createdAt`, `updatedAt`

### `notefolders`
- `name` String (unique, required)
- `subject` String (required)
- `description` String
- `createdAt`, `updatedAt`

### `generatednotes`
- `topic` String
- `subject` String
- `language` Enum(`en`,`mr`)
- `examFocus` String
- `content` String
- `pdfPath` String
- `createdAt`, `updatedAt`

### `assignmentsolutions`
- `question` String
- `subject` String
- `questionType` Enum(`theory`,`numerical`,`programming`)
- `language` Enum(`en`,`mr`)
- `format` Enum(`short`,`detailed`)
- `solution` String
- `steps` String[]
- `disclaimer` String
- `createdAt`, `updatedAt`

### `reminders`
- `title` String
- `subject` String
- `dueDate` Date
- `notifyAt` Date
- `status` Enum(`pending`,`in-progress`,`completed`)
- `priority` Enum(`low`,`medium`,`high`)
- `createdAt`, `updatedAt`

### `examplans`
- `examName` String
- `subject` String
- `examDate` Date
- `alertOffsetHours` Number
- `revisionTasks[]`
- `createdAt`, `updatedAt`

### `resumeprofiles`
- `fullName`, `email`, `phone`
- `summary`
- `education[]`
- `skills[]`
- `projects[]`
- `template`
- `pdfPath`
- `createdAt`, `updatedAt`

### `plagiarismreports`
- `inputText` String
- `similarityPercent` Number
- `matches[]`
- `reportPath`
- `createdAt`, `updatedAt`

### `documentjobs`
- `tool` Enum
- `inputFiles[]`
- `outputFile`
- `status` Enum(`queued`,`processing`,`completed`,`failed`)
- `error`
- `createdAt`, `updatedAt`

## Index Recommendations
- `notes`: subject, folder, title text index
- `reminders`: dueDate + status
- `examplans`: examDate
- `documentjobs`: status + createdAt
