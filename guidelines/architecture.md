# Architecture Guidelines

## Purpose

This document defines the architectural standards for the Internal Quality Assurance Management System frontend.

All contributors and AI agents must follow these guidelines when implementing new features or modifying existing functionality.

---

# Core Principles

## Feature-First Development

The application follows a hybrid feature-based architecture.

Business functionality should be organized around domains rather than technical layers.

Examples:

- Students
- Faculty
- Departments
- Accreditation
- Reports
- Users

### Rule

Code should live as close as possible to the feature that owns it.

Promote code to shared modules only when it is reused by multiple features.

---

## Client-First Architecture

This application is an interactive administrative platform.

Most pages contain:

- Data tables
- Forms
- Filters
- Search
- CRUD operations
- Dashboards

Therefore the application follows a client-first architecture.

### Use Client Components For

- Feature pages
- Forms
- Tables
- Search
- Filters
- Dashboards
- CRUD workflows
- Interactive UI

### Use Server Components For

- Root layouts
- Route group layouts
- Authentication wrappers
- Static content
- Initial application composition

Do not introduce Server Components unless they provide a clear benefit.

---

## Backend Is The Source Of Truth

Frontend authorization exists for user experience only.

The backend remains responsible for:

- Authentication
- Authorization
- Permission checks
- Data validation
- Business rules

Never rely on frontend checks for security.

---

# Project Structure

```txt
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── forgot-password/
│   │
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   ├── students/
│   │   ├── faculty/
│   │   ├── departments/
│   │   ├── accreditation/
│   │   ├── reports/
│   │   └── settings/
│   │
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── ui/
│   └── shared/
│
├── features/
│   ├── students/
│   ├── faculty/
│   ├── departments/
│   ├── accreditation/
│   ├── reports/
│   └── users/
│
├── hooks/
├── types/
├── lib/
├── providers/
├── constants/
└── utils/
```

## The above Folder structure is just an example, only the actual feature list may differ.

# Route Organization

The application uses Next.js Route Groups.

Route groups allow layout separation without affecting URLs.

Example:

```txt
app/(dashboard)/students/page.tsx
```

Produces:

```txt
/students
```

not:

```txt
/(dashboard)/students
```

## Route Groups

### (auth)

Authentication-related routes.

Examples:

- /login
- /forgot-password

Characteristics:

- No sidebar
- No dashboard navigation
- Minimal layout

### (dashboard)

Protected application routes.

Examples:

- /dashboard
- /students
- /faculty
- /departments
- /accreditation
- /reports
- /settings

Characteristics:

- Sidebar
- Top navigation
- Breadcrumbs
- Authenticated access

## Rules

All protected application pages should live inside the dashboard route group.

Authentication-related pages should live inside the auth route group.

Route groups must be used for layout separation and must not affect public URLs.

---

# Folder Responsibilities

## app/

Contains:

- Routes
- Layouts
- Route groups
- Loading states
- Error boundaries

Pages should remain thin and primarily compose feature components.

Pages should not contain business logic.

---

## components/ui/

Contains generic reusable UI primitives.

Examples:

- Button
- Input
- Dialog
- Select
- DataTable
- Badge
- Card

Most components should be based on shadcn/ui.

---

## components/shared/

Contains reusable application-level components.

Examples:

- PageHeader
- SearchBar
- EmptyState
- ErrorState
- LoadingState
- PermissionGate

These components may understand application concepts but must not belong to a specific domain.

---

## features/

Contains all domain-specific functionality.

Example:

```txt
features/
└── students/
    ├── components/
    ├── hooks/
    ├── services/
    ├── schemas/
    ├── types/
    └── utils/
```

Feature code should remain self-contained whenever possible.

---

## lib/

Contains framework integrations and external library configuration.

Examples:

- api-client
- auth configuration
- query client
- utility integrations

---

## providers/

Contains application-level providers.

Examples:

- Query Provider
- Auth Provider
- Theme Provider

---

## hooks/

Contains globally reusable hooks.

Feature-specific hooks belong inside the owning feature.

---

## types/

Contains globally shared types.

Avoid placing feature-specific types here.

---

## utils/

Contains pure utility functions.

Utilities should not perform API requests.

---

# Dependency Rules

Allowed:

```txt
Page → Feature

Feature → Shared
Feature → Lib
Feature → Types

Components → Shared UI
```

Not Allowed:

```txt
Shared → Feature

Feature A → Feature B
```

Cross-feature dependencies should be avoided whenever possible.

Shared abstractions should be extracted instead.

---

# Data Flow

All data access should follow the same flow.

```txt
Page
↓
Feature Component
↓
Custom Hook
↓
Service
↓
Axios Client
↓
Backend API
```

Never call APIs directly from components.

Never use fetch directly in components.

---

# State Management

## Server State

Use:

- TanStack Query

Examples:

- Students
- Faculty
- Reports
- Accreditation data

Do not store server data in Zustand.

Do not use useEffect for API fetching.

---

## Client State

Use:

- Zustand

Examples:

- Sidebar state
- User preferences
- Modal state
- Temporary UI state

Do not use Zustand for server data.

---

## Local State

Use:

- useState
- useReducer

For component-specific state only.

---

# API Architecture

All API communication must use the centralized API client.

```txt
lib/
└── api-client.ts
```

Rules:

- No direct fetch calls
- No additional axios instances
- No hardcoded API URLs

All requests should be implemented through feature services.

Example:

```txt
features/students/services/student.service.ts
```

---

# Type Safety

API contracts are the source of truth.

Frontend types must be generated from OpenAPI specifications.

Do not manually duplicate backend DTOs.

Rules:

- Never use any
- Prefer generated types
- Infer form types from Zod schemas

---

# Forms

Use:

- React Hook Form
- Zod

Every form must:

- Define a schema
- Infer types from the schema
- Use reusable form components

Do not:

- Create manual validation logic
- Duplicate validation rules
- Use uncontrolled form patterns

---

# Authentication

Authentication is handled through Auth.js.

The backend owns:

- Users
- Credentials
- Roles
- Permissions

Frontend sessions exist primarily for UI and navigation.

---

# Authorization

Authorization follows a hybrid RBAC + Permission model.

Structure:

```txt
User
↓
Role
↓
Permissions
```

Permissions are the source of truth.

Examples:

- students.view
- students.create
- faculty.edit
- reports.export

Use permissions instead of hardcoded role checks whenever possible.

Frontend permission checks are for user experience only.

Backend permission checks are mandatory.

---

# Shared Code Policy

Do not move code into shared folders prematurely.

A component, hook, utility, schema, or type should only become shared when:

- It is used by multiple features
- It is clearly generic

Default location:

```txt
Owning Feature
```

Promotion path:

```txt
Feature
↓
Shared
```

Never the reverse.

---

# Database Access Policy

The frontend must never access the database directly.

The frontend does not communicate with:

- PostgreSQL
- Prisma
- Database clients
- ORM instances

All data access must occur through backend APIs.

Required flow:

Frontend
↓
API
↓
Backend
↓
Prisma
↓
Database

Forbidden:

Frontend
↓
Prisma
↓
Database

Forbidden:

Frontend
↓
Database

# AI Agent Rules

Before implementing any feature:

1. Search the codebase.
2. Read existing implementations.
3. Reuse existing patterns.
4. Reuse existing components.
5. Reuse existing hooks.
6. Reuse existing services.
7. Reuse existing schemas.
8. Reuse existing generated types.

Do not introduce new architectural patterns without justification.

Do not create duplicate implementations.

Prefer consistency over personal preference.

When uncertain, follow existing implementations.

Always keep pages thin and move business logic into features.

Always follow the architecture described in this document.
