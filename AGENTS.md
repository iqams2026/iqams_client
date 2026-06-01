<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# Internal Quality Assurance Management System Frontend

## Tech Stack

- Next.js 15
- TypeScript
- Tailwind CSS
- shadcn/ui
- TanStack Query
- Zustand
- Axios
- React Hook Form
- Zod
- Auth.js (NextAuth)

---

# Primary Goal

Build a maintainable, scalable, accessible, and type-safe administrative platform.

Prioritize:

- Consistency
- Reusability
- Simplicity
- Accessibility
- Type Safety

Avoid:

- Duplicate components
- Duplicate API integrations
- Business logic in UI components
- Architectural drift

---

# Required Reading

Before making changes, review the relevant guideline documents.

## Core Architecture

- ./guidelines/architecture.md

Defines:

- Project structure
- Feature architecture
- Route organization
- Dependency rules
- Data flow

---

## Component Development

- ./guidelines/component-guidelines.md

Defines:

- Component structure
- Naming conventions
- Page composition
- Tables
- Dialogs
- Loading states

---

## API Integration

- ./guidelines/api-integration.md

Defines:

- Axios usage
- TanStack Query patterns
- OpenAPI generated types
- Query keys
- Mutations
- Error handling

---

## State Management

- ./guidelines/state-management.md

Defines:

- TanStack Query responsibilities
- Zustand responsibilities
- Local component state

---

## Forms & Validation

- ./guidelines/forms-and-validation.md

Defines:

- React Hook Form
- Zod schemas
- Validation rules
- Form architecture

---

## TypeScript Standards

- ./guidelines/typescript-guidelines.md

Defines:

- Type safety rules
- OpenAPI type usage
- DTO usage
- Generic usage
- Import conventions

---

## Authorization

- ./guidelines/authorization-guidelines.md

Defines:

- RBAC + Permissions
- Permission naming
- Permission checks
- PermissionGate usage

---

## Styling Standards

- ./guidelines/styling-guidelines.md

Defines:

- Tailwind conventions
- shadcn usage
- Layout patterns
- Responsive design
- Accessibility requirements

---

# Project Decisions

The following architectural decisions are locked.

## Architecture

- Hybrid Feature-Based Architecture
- Next.js Route Groups
- Client-First Application Design

---

## API Layer

- Axios
- Centralized API Client
- Feature Service Layer

---

## State Management

Server State:

- TanStack Query

Client State:

- Zustand

Component State:

- useState
- useReducer

---

## Forms

- React Hook Form
- Zod

---

## UI

- shadcn/ui
- Tailwind CSS

---

## Authentication

- Auth.js (NextAuth)

---

## Authorization

- RBAC + Permissions
- Backend is source of truth

---

## API Contracts

- OpenAPI
- Generated Frontend Types

---

# General Rules

Before implementing a feature:

1. Read relevant guideline documents.
2. Search existing implementations.
3. Reuse existing patterns.
4. Reuse existing components.
5. Reuse existing hooks.
6. Reuse existing services.
7. Reuse existing schemas.
8. Reuse existing generated types.

---

# Forbidden Practices

Do not:

- Use `any`
- Fetch data with `useEffect`
- Store server state in Zustand
- Call APIs directly from components
- Create additional Axios instances
- Duplicate existing functionality
- Introduce new architectural patterns without justification
- Hardcode permissions
- Bypass guideline documents
- Import Prisma Client
- Connect directly to a database
- Execute SQL from the frontend
- Bypass backend APIs

---

# Decision Framework

When uncertain:

1. Follow architecture.md.
2. Follow existing implementations.
3. Prefer consistency over personal preference.
4. Ask for clarification before making architectural changes.

Maintain long-term consistency across the entire codebase.
