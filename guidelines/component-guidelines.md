# Component Guidelines

## Purpose

This document defines standards for creating, organizing, and maintaining UI components.

All components should prioritize:

- Reusability
- Consistency
- Accessibility
- Simplicity

---

# Component Philosophy

Components should have a single responsibility.

Separate:

- UI
- Data Fetching
- Business Logic

Components should focus primarily on presentation.

---

# Component Hierarchy

## UI Components

Location:

```txt
components/ui/
```

Contains generic reusable primitives.

Examples:

- Button
- Input
- Dialog
- Select
- Card
- Badge
- DataTable

Most components should be based on shadcn/ui.

These components must not contain business logic.

---

## Shared Components

Location:

```txt
components/shared/
```

Contains reusable application-level components.

Examples:

- PageHeader
- SearchBar
- EmptyState
- ErrorState
- LoadingState
- PermissionGate

Shared components may understand application concepts but must not belong to a specific feature.

---

## Feature Components

Location:

```txt
features/*/components/
```

Examples:

```txt
features/students/components/
├── student-table.tsx
├── student-form.tsx
├── student-details-card.tsx
```

Feature components own domain-specific UI.

---

# Naming Conventions

## Components

Use PascalCase.

Examples:

```txt
StudentTable
StudentForm
StudentDetailsCard
FacultyTable
AccreditationReviewDialog
```

Avoid:

```txt
Table
Form
Card
Component
```

Names should communicate purpose.

---

## Files

Use kebab-case.

Examples:

```txt
student-table.tsx
student-form.tsx
student-details-card.tsx
```

---

# Component Structure

Recommended structure:

```tsx
type Props = {
  ...
};

export function StudentTable({ ... }: Props) {
  return (
    ...
  );
}
```

Prefer named exports.

Avoid default exports unless required by Next.js routing.

---

# Page Composition Rules

Pages should compose components.

Good:

```txt
Page
├── PageHeader
├── SearchFilters
├── StudentTable
└── Pagination
```

Bad:

```txt
Page
├── API calls
├── Business logic
├── Table implementation
├── Form implementation
└── Filtering logic
```

Pages should remain thin.

---

# Data Fetching Rules

Components should not fetch data directly.

Do not:

```tsx
useEffect(...)
fetch(...)
axios(...)
```

inside presentation components.

Use:

```txt
Hook
↓
Service
↓
API
```

Example:

```txt
useStudents()
↓
student.service.ts
```

---

# Table Standards

All tables must support:

- Loading state
- Empty state
- Error state

When applicable:

- Pagination
- Search
- Sorting
- Filtering

Prefer using a shared DataTable abstraction.

Do not create a new table implementation for every feature.

---

# Form Standards

Forms should use:

- React Hook Form
- Zod

Form responsibilities:

- Input rendering
- Validation display
- Submission handling

Validation rules belong in schemas.

---

# Dialog Standards

Dialogs should:

- Have a clear title
- Have a clear action
- Support keyboard navigation

Examples:

- Create Student
- Edit Faculty
- Delete Accreditation Record

Avoid generic dialog titles.

---

# Loading States

Every async UI must provide loading feedback.

Use:

- Skeletons
- LoadingState component
- Spinner when appropriate

Do not leave blank screens while loading.

---

# Empty States

Every collection view must support empty states.

Example:

```txt
No students found.
Create a student to get started.
```

Avoid empty tables with no explanation.

---

# Error States

Every async component must support error states.

Use a consistent ErrorState component.

Display user-friendly messages.

Do not expose raw backend errors.

---

# Accessibility

All interactive components must:

- Be keyboard accessible
- Have visible focus states
- Use semantic HTML
- Include labels where applicable

Accessibility is not optional.

---

# Reusability Rules

Before creating a component:

1. Search existing components.
2. Check shared components.
3. Check feature components.
4. Reuse existing patterns.

Only create a new component when necessary.

---

# Shared Component Promotion

Default location:

```txt
Owning Feature
```

Promote to shared only when:

- Used by multiple features
- Clearly generic

Do not prematurely move components into shared folders.

---

# AI Agent Rules

Before creating a component:

1. Search for similar components.
2. Reuse existing patterns.
3. Follow naming conventions.
4. Follow folder conventions.
5. Maintain consistency with existing UI.

Do not create duplicate implementations.

Prefer extending existing components over creating new ones.
