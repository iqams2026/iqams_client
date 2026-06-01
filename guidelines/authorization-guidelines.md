# Authorization Guidelines

## Purpose

This document defines authorization standards for the application.

The application uses a hybrid:

- Role-Based Access Control (RBAC)
- Permission-Based Authorization (PBAC)

Permissions are the source of truth.

Roles are collections of permissions.

---

# Core Principle

Authorization is enforced by the backend.

Frontend authorization exists for:

- User Experience
- Navigation Control
- Conditional UI Rendering

Frontend authorization is not a security mechanism.

---

# Authorization Model

Structure:

```txt id="ix5wcf"
User
↓
Role
↓
Permissions
```

Example:

```txt id="a7tsww"
Role: College Admin

Permissions:
- students.view
- students.create
- students.update
- faculty.view
- reports.view
```

---

# Source of Truth

Backend owns:

- Roles
- Permissions
- Authorization Rules

Frontend consumes permission information.

Never hardcode permissions independently from backend definitions.

---

# Permission Naming

Permissions must follow:

```txt id="8z91yk"
resource.action
```

Examples:

```txt id="j14bq7"
students.view
students.create
students.update
students.delete

faculty.view
faculty.create
faculty.update

departments.view

reports.view
reports.export

accreditation.submit
accreditation.review
accreditation.approve
```

---

# Permission Naming Rules

Use:

```txt id="utjlwm"
resource.action
```

Avoid:

```txt id="mptf6d"
viewStudents
canEditStudent
studentUpdatePermission
```

Consistency is mandatory.

---

# Role Usage

Roles should not be checked directly unless absolutely necessary.

Avoid:

```ts id="c7vjlwm"
user.role === "ADMIN";
```

Prefer:

```ts id="4y0g0n"
hasPermission("students.create");
```

Permissions provide greater flexibility.

---

# Permission Types

Centralize permission definitions.

Location:

```txt id="jwnlfr"
src/types/permissions.ts
```

Example:

```ts id="gjnux7"
export type Permission =
  | "students.view"
  | "students.create"
  | "students.update"
  | "students.delete";
```

Avoid scattered string literals.

---

# Permission Utilities

Create reusable permission helpers.

Example:

```ts id="pwjjrv"
hasPermission(permission);

hasAnyPermission(permissions);

hasAllPermissions(permissions);
```

Permission logic should not be duplicated.

---

# Navigation Authorization

Navigation visibility should be permission-driven.

Example:

```txt id="mq0o4e"
Students Menu
↓
Requires students.view
```

```txt id="mqxh2y"
Reports Menu
↓
Requires reports.view
```

Hide inaccessible navigation items.

---

# Page Authorization

Pages may perform permission checks for UX.

Example:

```txt id="hhy0qq"
Students Page
↓
students.view
```

Unauthorized users should see:

- Unauthorized page
- Redirect
- Access denied message

depending on application requirements.

---

# Component Authorization

Permission checks may control:

- Buttons
- Actions
- Sections
- Menus
- Tabs

Examples:

```txt id="0b4t4t"
Create Student Button
↓
students.create
```

```txt id="7ntd73"
Delete Faculty Button
↓
faculty.delete
```

---

# PermissionGate Component

Use a reusable permission component.

Example:

```txt id="m2n87j"
<PermissionGate permission="students.create">
  <CreateStudentButton />
</PermissionGate>
```

Avoid duplicating permission logic across components.

---

# Backend Responsibility

Frontend checks improve user experience.

Backend checks enforce security.

Every protected API endpoint must validate permissions.

Example:

```txt id="kgiyam"
Frontend
↓
Shows button

Backend
↓
Validates permission
```

Both are required.

---

# API Calls

Never assume frontend authorization guarantees access.

All backend requests may fail due to insufficient permissions.

Handle authorization failures gracefully.

Examples:

```txt id="6bsmym"
403 Forbidden

401 Unauthorized
```

---

# Unauthorized States

Provide consistent UI.

Examples:

```txt id="qg6t5r"
Access Denied

Insufficient Permissions

Contact Administrator
```

Avoid exposing internal authorization details.

---

# Route Protection

Protected routes should verify:

- Authentication
- Required permissions

Authentication alone is not sufficient.

---

# Permission Ownership

Permissions should be feature-oriented.

Examples:

```txt id="jlwmwj"
students.*

faculty.*

departments.*

reports.*

accreditation.*
```

Avoid generic permissions.

Bad:

```txt id="jphsgn"
manage
admin
editor
```

---

# Feature Guidelines

Each feature should define required permissions.

Example:

```txt id="d5ndpn"
Students

View:
students.view

Create:
students.create

Edit:
students.update

Delete:
students.delete
```

---

# AI Agent Rules

Before implementing authorization:

1. Search existing permission definitions.
2. Reuse existing permission utilities.
3. Reuse PermissionGate components.
4. Follow naming conventions.
5. Prefer permission checks over role checks.

Never:

- Hardcode role checks.
- Duplicate permission logic.
- Use inconsistent permission names.
- Assume frontend authorization is secure.

Always:

- Use centralized permission definitions.
- Use reusable permission helpers.
- Treat backend authorization as the source of truth.
