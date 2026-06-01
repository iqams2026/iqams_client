# Forms and Validation Guidelines

## Purpose

This document defines standards for building forms and validation across the application.

The goal is to ensure:

- Consistency
- Type Safety
- Reusability
- Accessibility
- Maintainability

All forms must follow these standards.

---

# Technology Stack

Forms must use:

- React Hook Form
- Zod

Do not introduce additional form libraries without approval.

---

# Standard Form Architecture

All forms should follow:

```txt id="6jv78q"
UI Component
↓
React Hook Form
↓
Zod Schema
↓
Mutation Hook
↓
Service
↓
API
```

Example:

```txt id="vrrjlwm"
StudentForm
↓
student.schema.ts
↓
useCreateStudent
↓
student.service.ts
```

---

# Folder Structure

Feature forms should live inside their owning feature.

Example:

```txt id="x3hprz"
features/students/
├── components/
│   └── student-form.tsx
│
├── schemas/
│   └── student.schema.ts
│
├── hooks/
│   └── use-create-student.ts
```

---

# Schema Rules

Every form must have a Zod schema.

Example:

```ts id="x3vknp"
export const createStudentSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
});
```

Validation rules must live in schemas.

Do not place validation logic inside components.

---

# Type Inference

Always infer types from schemas.

Good:

```ts id="tx3o6h"
export type CreateStudentFormData = z.infer<typeof createStudentSchema>;
```

Bad:

```ts id="6lfx8n"
type CreateStudentFormData = {
  ...
};
```

when the schema already exists.

---

# Naming Conventions

Schema:

```txt id="b5hrug"
create-student.schema.ts
update-student.schema.ts
```

Schema Variables:

```txt id="axylkc"
createStudentSchema
updateStudentSchema
```

Types:

```txt id="2g4x8o"
CreateStudentFormData
UpdateStudentFormData
```

---

# Form Components

Form components should focus on:

- Rendering fields
- Validation feedback
- Submission

Form components should not:

- Call APIs directly
- Contain business logic
- Perform manual validation

---

# Form Layout

Use consistent sections for large forms.

Example:

```txt id="7ewmd0"
General Information

Contact Information

Academic Information

Additional Information
```

Large forms should be split into logical groups.

---

# Reusable Form Components

Prefer reusable form controls.

Examples:

```txt id="z9gf5f"
FormInput

FormTextarea

FormSelect

FormDatePicker

FormCheckbox

FormRadioGroup
```

Avoid repeating field markup across features.

---

# Validation Messages

Validation messages must be user-friendly.

Good:

```txt id="97d9q4"
Student name is required.
```

Good:

```txt id="9bg2hy"
Please enter a valid email address.
```

Bad:

```txt id="5ycvpy"
Invalid value.
```

Bad:

```txt id="7tkjlwm"
Validation failed.
```

---

# Error Display

Validation errors should appear:

- Near the field
- Immediately understandable
- Consistently styled

Do not display validation errors only in toast notifications.

---

# Submission Handling

Form submission should be handled through mutation hooks.

Example:

```txt id="7i8bta"
StudentForm
↓
useCreateStudent
↓
student.service.ts
```

Do not call APIs directly inside form components.

---

# Loading State

All submissions must provide feedback.

Examples:

```txt id="4kvjlwm"
Saving...

Submitting...

Updating...
```

Buttons should be disabled during submission.

Prevent duplicate submissions.

---

# Success Handling

Success states should be consistent.

Examples:

- Success toast
- Redirect
- Dialog close
- Data refresh

Use the same pattern throughout a feature.

---

# Edit Forms

Edit forms should:

- Load existing values
- Populate defaults
- Reuse the same schema when possible

Avoid creating entirely separate form implementations.

---

# Multi-Step Forms

Use multi-step forms only when necessary.

Examples:

```txt id="4t61ii"
Accreditation Submission

Faculty Registration Wizard
```

Wizard progress state should be managed using Zustand when shared across steps.

---

# File Uploads

File uploads should:

- Validate file type
- Validate file size
- Display upload progress
- Display upload status

Validation rules must be defined centrally.

---

# Accessibility

All fields must:

- Have labels
- Have error descriptions
- Be keyboard accessible

Avoid placeholder-only labels.

---

# Form Reset Rules

Forms should reset:

- After successful creation
- When explicitly requested by the user

Do not clear user input after failed submissions.

---

# Common Anti-Patterns

Avoid:

```txt id="fjlwm4"
Manual validation inside components
```

Avoid:

```txt id="m7w6e8"
Calling APIs directly from forms
```

Avoid:

```txt id="clm8rf"
Duplicating schemas
```

Avoid:

```txt id="j7tn7g"
Using local state for entire forms
```

Avoid:

```txt id="x0p3ya"
Custom validation systems
```

---

# AI Agent Rules

Before creating a form:

1. Search for existing form patterns.
2. Search for reusable form controls.
3. Create a Zod schema.
4. Infer types from the schema.
5. Use React Hook Form.
6. Use mutation hooks for submissions.
7. Reuse existing validation patterns.

Never:

- Validate manually.
- Call APIs directly.
- Duplicate schemas.
- Create feature-specific form patterns when an existing pattern exists.

Maintain consistency across all forms.
