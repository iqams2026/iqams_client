# TypeScript Guidelines

## Purpose

This document defines TypeScript standards for the application.

The goal is to ensure:

- Type Safety
- Consistency
- Maintainability
- Predictability

All code must follow these standards.

---

# Core Principles

TypeScript is not optional.

The application follows a strict type-safe development approach.

Rules:

- Prefer explicit types.
- Prefer generated types.
- Avoid type duplication.
- Avoid unsafe type assertions.
- Avoid any.

---

# Strict Type Safety

The codebase must operate under strict TypeScript settings.

Never disable type checking to bypass errors.

Bad:

```ts
// @ts-ignore
```

Bad:

```ts
// @ts-nocheck
```

These should only be used in exceptional circumstances and require justification.

---

# The Any Rule

Do not use:

```ts
any;
```

Examples:

Bad:

```ts
const data: any;
```

Bad:

```ts
function transform(value: any);
```

---

## Allowed Alternatives

Use:

```ts
unknown;
```

when the type is truly unknown.

Example:

```ts
function parse(value: unknown);
```

Validate before use.

---

# OpenAPI Generated Types

API contracts are the source of truth.

Frontend DTOs must come from generated OpenAPI types.

Examples:

Good:

```ts
StudentResponse;
CreateStudentRequest;
UpdateStudentRequest;
```

Bad:

```ts
interface Student {
 ...
}
```

when the type already exists in generated contracts.

---

# Type Ownership

## Global Types

Location:

```txt
src/types/
```

Examples:

```txt
pagination.ts
permissions.ts
common.ts
```

---

## Feature Types

Location:

```txt
features/*/types/
```

Examples:

```txt
features/students/types/
features/faculty/types/
```

Feature-specific types belong with their feature.

---

# Interfaces vs Types

Use:

```ts
type;
```

by default.

Example:

```ts
type StudentStatus = "ACTIVE" | "INACTIVE";
```

Use:

```ts
interface;
```

when defining object contracts that benefit from extension.

Example:

```ts
interface BaseEntity {
  id: string;
}
```

---

# DTO Rules

Data Transfer Objects should match backend contracts.

Examples:

```ts
CreateStudentRequest;
UpdateStudentRequest;
StudentResponse;
```

Avoid:

```ts
StudentDto;
StudentData;
StudentPayload;
```

when clearer naming already exists.

---

# Form Types

Always infer from schemas.

Good:

```ts
export type CreateStudentFormData = z.infer<typeof createStudentSchema>;
```

Bad:

```ts
type CreateStudentFormData = {
 ...
};
```

when the schema already exists.

---

# Enums

Prefer union types.

Good:

```ts
type StudentStatus = "ACTIVE" | "INACTIVE";
```

Avoid TypeScript enums unless interoperability requires them.

Bad:

```ts
enum StudentStatus {
  ACTIVE,
  INACTIVE,
}
```

---

# Utility Types

Prefer built-in TypeScript utility types.

Examples:

```ts
Partial<T>;

Pick<T>;

Omit<T>;

Required<T>;

Readonly<T>;
```

Avoid duplicating existing utility behavior.

---

# Nullable Values

Be explicit.

Good:

```ts
string | null;
```

Good:

```ts
Student | undefined;
```

Avoid ambiguous values.

---

# Function Typing

Always type public functions.

Good:

```ts
function getStudent(id: string): Promise<StudentResponse>;
```

Avoid implicit return types for exported functions.

---

# Component Props

Always define props types.

Good:

```ts
type StudentTableProps = {
  students: StudentResponse[];
};
```

Bad:

```ts
export function StudentTable(props) {
 ...
}
```

---

# React Event Types

Use proper event types.

Examples:

```ts
React.ChangeEvent<HTMLInputElement>;

React.FormEvent<HTMLFormElement>;

React.MouseEvent<HTMLButtonElement>;
```

Avoid:

```ts
event: any;
```

---

# Generic Components

Use generics where appropriate.

Example:

```ts
type DataTableProps<T> = {
  data: T[];
};
```

Generics should improve reuse without harming readability.

---

# Type Assertions

Avoid unnecessary assertions.

Bad:

```ts
value as Student;
```

Prefer proper typing.

Only use assertions when absolutely necessary.

---

# Non-Null Assertions

Avoid:

```ts
value!;
```

Use safer alternatives whenever possible.

---

# Query Types

Query hooks must return typed data.

Good:

```ts
useQuery<StudentResponse[]>;
```

Avoid:

```ts
useQuery<any>;
```

---

# Service Types

Services must return typed responses.

Good:

```ts
Promise<StudentResponse>;
```

Bad:

```ts
Promise<any>;
```

---

# Permission Types

Permissions should use centralized types.

Example:

```ts
type Permission =
  | "students.view"
  | "students.create"
  | "students.update"
  | "students.delete";
```

Avoid string literals scattered throughout the codebase.

---

# Constants

Prefer typed constants.

Good:

```ts
export const PAGE_SIZE = 20;
```

Use readonly objects when appropriate.

---

# Import Rules

Prefer type-only imports.

Good:

```ts
import type { StudentResponse } from "...";
```

Use type imports whenever possible.

---

# AI Agent Rules

Before creating a new type:

1. Search generated OpenAPI types.
2. Search feature types.
3. Search shared types.
4. Reuse existing types when available.

Never:

- Use any.
- Duplicate generated DTOs.
- Ignore TypeScript errors.
- Create unnecessary type aliases.

Always:

- Prefer generated contracts.
- Infer from schemas.
- Use strict typing.
- Maintain consistency.
