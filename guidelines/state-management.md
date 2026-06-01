# State Management Guidelines

## Purpose

This document defines how state should be managed throughout the application.

The goal is to ensure a consistent and predictable approach to state management.

---

# Core Principle

Different types of state require different tools.

Do not use a single solution for every problem.

State ownership should follow:

```txt
Server State
↓
TanStack Query

Global UI State
↓
Zustand

Component State
↓
useState / useReducer
```

---

# State Categories

The application recognizes three categories of state:

1. Server State
2. Global Client State
3. Local Component State

Choosing the correct category is critical.

---

# Server State

## Definition

Data that originates from the backend.

Examples:

- Students
- Faculty
- Departments
- Accreditation Records
- Reports
- Dashboard Statistics
- User Profiles

---

## Tool

Use:

```txt
TanStack Query
```

---

## Rules

Server state must:

- Be fetched using TanStack Query
- Be cached using TanStack Query
- Be invalidated using TanStack Query

Do not store server state in:

- Zustand
- Context
- Local component state

---

## Examples

Good:

```txt
useStudents()
useFaculty()
useReports()
```

Bad:

```txt
studentStore
facultyStore
reportStore
```

---

## Query Ownership

Feature data belongs inside feature hooks.

Example:

```txt
features/students/hooks/
├── use-students.ts
├── use-student.ts
├── use-create-student.ts
└── use-update-student.ts
```

---

## Why

TanStack Query already provides:

- Caching
- Refetching
- Stale data management
- Request deduplication
- Retry logic
- Mutation support

Do not rebuild these features using Zustand.

---

# Global Client State

## Definition

Application state that exists only in the browser.

Examples:

- Sidebar state
- Theme preferences
- Modal state
- User interface preferences
- Active navigation state
- Temporary workflow state

---

## Tool

Use:

```txt
Zustand
```

---

## Store Location

```txt
src/stores/
```

Examples:

```txt
sidebar-store.ts
theme-store.ts
ui-store.ts
```

---

## Rules

Global state should:

- Be lightweight
- Be UI-focused
- Avoid backend data

Do not store:

- Student records
- Faculty records
- Reports
- API responses

inside Zustand.

---

## Good Examples

```txt
Sidebar Open/Closed

Theme Preference

Current Wizard Step

Active Modal
```

---

## Bad Examples

```txt
Student List

Faculty List

Dashboard Statistics

Reports
```

These belong in TanStack Query.

---

# Local Component State

## Definition

State used only by a single component.

---

## Tools

Use:

```txt
useState
```

or

```txt
useReducer
```

---

## Examples

Good:

```txt
Input Value

Selected Tab

Accordion State

Dropdown Open State
```

---

## Rules

Keep local state local.

Do not move local state into Zustand unless multiple unrelated components require it.

---

# Context API Usage

Context should be used sparingly.

---

## Allowed

Examples:

```txt
Theme Context

Auth Context

Application Providers
```

---

## Avoid

Do not use Context for:

```txt
Students

Faculty

Reports

Accreditation Data
```

Use TanStack Query instead.

---

# Zustand Guidelines

## Store Design

Stores should be small and focused.

Good:

```txt
Sidebar Store

Theme Store

UI Store
```

Bad:

```txt
App Store
```

Avoid large monolithic stores.

---

## Store Responsibilities

Stores should manage:

- UI state
- Temporary workflow state
- User preferences

Stores should not manage:

- API communication
- Server caching
- Business data

---

# TanStack Query Guidelines

## Reads

Use:

```txt
useQuery
```

for all read operations.

---

## Writes

Use:

```txt
useMutation
```

for all write operations.

Examples:

```txt
Create Student

Update Faculty

Delete Department

Submit Accreditation
```

---

## Invalidation

Mutations must invalidate affected queries.

Examples:

```txt
Create Student
↓
Invalidate students list
```

```txt
Update Student
↓
Invalidate student detail
↓
Invalidate student list
```

---

# Decision Tree

When adding new state:

Question 1:

```txt
Does this data come from the backend?
```

Yes:

```txt
TanStack Query
```

No:

Continue.

---

Question 2:

```txt
Is this state shared across multiple areas of the application?
```

Yes:

```txt
Zustand
```

No:

Continue.

---

Question 3:

```txt
Is this state only used by a single component?
```

Yes:

```txt
useState
```

or

```txt
useReducer
```

---

# Anti-Patterns

Avoid:

```txt
Fetching API data with useEffect
```

Avoid:

```txt
Storing API responses in Zustand
```

Avoid:

```txt
Large global stores
```

Avoid:

```txt
Duplicating server state
```

Avoid:

```txt
Using Context instead of TanStack Query
```

---

# AI Agent Rules

Before creating new state:

1. Determine if the state is server, client, or local.
2. Choose the correct state management tool.
3. Search existing stores.
4. Search existing query hooks.
5. Reuse existing patterns.

Never:

- Store server data in Zustand.
- Fetch API data with useEffect.
- Create monolithic stores.
- Duplicate existing state.

Always use the simplest solution that satisfies the requirement.
