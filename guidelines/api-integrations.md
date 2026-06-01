# API Integration Guidelines

## Purpose

This document defines standards for API communication, server state management, and data fetching.

All API interactions must follow these guidelines.

---

# Core Principles

The application follows a strict separation of concerns.

```txt id="u6asj5"
UI
↓
Hook
↓
Service
↓
API Client
↓
Backend
```

Components should never communicate directly with APIs.

---

# API Architecture

## Data Flow

All API requests must follow:

```txt id="9gppdc"
Page
↓
Feature Component
↓
Feature Hook
↓
Feature Service
↓
Axios Client
↓
Backend API
```

Example:

```txt id="f1p1nf"
StudentTable
↓
useStudents
↓
student.service.ts
↓
api-client.ts
↓
GET /students
```

---

# API Client

Location:

```txt id="y5yxfn"
src/lib/api-client.ts
```

The application must use a single centralized Axios instance.

Responsibilities:

- Base URL configuration
- Authentication headers
- Request interceptors
- Response interceptors
- Error handling
- Request configuration

---

## Rules

Do not:

```ts id="9h4zjy"
fetch(...)
```

Do not:

```ts id="tjlwmv"
axios.create(...)
```

inside features.

Do not:

```ts id="vxzsgn"
axios.get(...)
```

inside components.

Always use:

```txt id="iymu4v"
api-client.ts
```

---

# Feature Services

Each feature owns its API communication.

Location:

```txt id="nl6cfq"
features/students/services/
features/faculty/services/
features/accreditation/services/
```

Example:

```txt id="uf8jwl"
features/students/services/student.service.ts
```

Responsibilities:

- API communication
- Request construction
- Response typing

Responsibilities do NOT include:

- UI logic
- State management
- Notifications

---

## Example Structure

```txt id="1t2l5y"
student.service.ts

getStudents()
getStudent()
createStudent()
updateStudent()
deleteStudent()
```

---

# OpenAPI Generated Types

API contracts are the source of truth.

Frontend types must be generated from OpenAPI specifications.

Do not manually recreate backend DTOs.

---

## Rules

Prefer:

```ts id="3sp1rk"
CreateStudentRequest;
StudentResponse;
UpdateStudentRequest;
```

from generated types.

Avoid:

```ts id="rll2iz"
interface Student {
 ...
}
```

when equivalent generated types already exist.

---

# Server State Management

Server state must be managed using TanStack Query.

Examples:

- Students
- Faculty
- Reports
- Accreditation Data
- Dashboard Statistics

---

## Query Rules

Use:

```ts id="e8w8af"
useQuery();
```

for reads.

Use:

```ts id="q6m0xq"
useMutation();
```

for writes.

Do not fetch server data using:

```ts id="kh3b3j"
useEffect();
```

unless explicitly required.

---

# Query Key Standards

Query keys must be predictable and consistent.

Examples:

```ts id="c3n5x5"
["students"][("students", studentId)]["faculty"][("faculty", facultyId)][
  "reports"
][("reports", filters)];
```

Avoid inconsistent naming.

Bad:

```ts id="uh8l5w"
["student"]["allStudents"]["student-list"];
```

---

# Query Organization

Feature-specific queries belong inside feature hooks.

Example:

```txt id="qprjfy"
features/students/hooks/
├── use-students.ts
├── use-student.ts
├── use-create-student.ts
└── use-update-student.ts
```

---

# Mutations

Mutations should:

- Call feature services
- Invalidate relevant queries
- Return typed responses

Example:

```txt id="mb79rt"
Create Student
↓
Mutation
↓
Invalidate ["students"]
```

---

# Cache Invalidation

Always invalidate affected data after mutations.

Examples:

Create Student:

```txt id="e8jjh4"
Invalidate:
["students"]
```

Update Student:

```txt id="fjlwmr"
Invalidate:
["students"]
["students", id]
```

Delete Student:

```txt id="6i6zqr"
Invalidate:
["students"]
```

---

# Error Handling

Services should throw errors.

Hooks should expose errors.

UI components should display errors.

Responsibilities:

```txt id="v0x13d"
Service
↓
Throw Error

Hook
↓
Expose Error

Component
↓
Render ErrorState
```

Do not swallow errors.

---

# Loading States

Every query must handle:

- Loading
- Success
- Error
- Empty

Examples:

```txt id="nhprfc"
LoadingState
ErrorState
EmptyState
```

---

# Pagination

Large collections must use server-side pagination.

Examples:

- Students
- Faculty
- Accreditation Records
- Reports

Do not fetch entire datasets unless necessary.

---

# Filtering & Search

Filtering and search should be performed server-side whenever possible.

Examples:

```txt id="w07htm"
students?search=john

students?page=2

students?department=CSE
```

Avoid fetching all records and filtering in the browser.

---

# Authentication

Authentication is handled by Auth.js.

The API client should automatically send authentication credentials.

Components should not manually attach authentication headers.

---

# Authorization

Frontend authorization exists for UX only.

Permission checks may:

- Show buttons
- Hide buttons
- Hide navigation

Backend authorization remains the source of truth.

Never rely on frontend checks for security.

---

# Backend Communication Rule

The frontend communicates exclusively through HTTP APIs.

Allowed:

- Axios
- Backend REST APIs

Not Allowed:

- Prisma Client
- Direct database connections
- Raw SQL
- Database SDKs

The frontend must never import Prisma packages.

# AI Agent Rules

Before creating a new API integration:

1. Search existing services.
2. Search existing hooks.
3. Reuse query key patterns.
4. Reuse existing generated types.
5. Reuse existing mutation patterns.

Do not:

- Call APIs directly from components.
- Use fetch directly.
- Create additional axios instances.
- Duplicate existing hooks.
- Duplicate existing services.

Maintain consistency across all features.
