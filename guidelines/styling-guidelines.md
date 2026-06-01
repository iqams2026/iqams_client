# Styling Guidelines

## Purpose

This document defines styling standards for the application.

The goal is to ensure:

- Consistency
- Maintainability
- Accessibility
- Responsive Design
- Predictable UI Development

All UI development must follow these guidelines.

---

# Technology Stack

The application uses:

- Tailwind CSS
- shadcn/ui

No additional styling frameworks should be introduced without approval.

---

# Core Principles

UI should prioritize:

- Clarity
- Consistency
- Accessibility
- Simplicity

Avoid unnecessary visual complexity.

The application is an administrative platform, not a marketing website.

Focus on usability over visual effects.

---

# Styling Hierarchy

The preferred order is:

```txt
shadcn/ui
↓
Shared Components
↓
Feature Components
```

Always reuse existing UI patterns before creating new ones.

---

# Tailwind Usage

Use Tailwind utility classes for styling.

Preferred:

```tsx
<div className="flex items-center gap-4">
```

Avoid:

```tsx
<div style={{ display: "flex" }}>
```

Inline styles should only be used when absolutely necessary.

---

# CSS Rules

Do not create feature-specific CSS files unless required.

Avoid:

```txt
students.css
faculty.css
dashboard.css
```

Prefer Tailwind utilities and reusable components.

---

# Component Styling

Styling should remain inside components.

Avoid creating styling abstractions too early.

Good:

```tsx
<Button className="w-full" />
```

Bad:

```tsx
<Button className="custom-button-large-primary" />
```

unless the pattern is widely reused.

---

# Layout System

Use a consistent page structure.

Recommended:

```txt
Page
├── PageHeader
├── Filters
├── Content
└── Actions
```

Example:

```txt
Students
├── PageHeader
├── SearchFilters
├── StudentTable
└── Pagination
```

---

# Spacing Standards

Use Tailwind spacing scale consistently.

Preferred:

```txt
gap-2
gap-4
gap-6
gap-8

p-2
p-4
p-6
p-8
```

Avoid arbitrary values.

Bad:

```txt
gap-[13px]
mt-[17px]
```

unless absolutely necessary.

---

# Width Rules

Prefer responsive width utilities.

Examples:

```txt
w-full

max-w-md
max-w-lg
max-w-xl

container
```

Avoid hardcoded widths whenever possible.

---

# Typography

Use semantic typography.

Examples:

```txt
Page Title
Section Title
Body Text
Caption Text
```

Avoid creating random text sizes.

Prefer consistent design tokens.

---

# Color Usage

Always use design tokens and theme variables.

Use:

```txt
primary
secondary
muted
destructive
accent
```

Avoid:

```txt
text-red-600
bg-blue-500
```

for business meaning.

Semantic colors should communicate intent.

Examples:

```txt
Success
Warning
Error
Information
```

---

# Status Indicators

Use consistent status badges.

Examples:

```txt
Draft
Submitted
Under Review
Approved
Rejected
```

Status styling should be centralized.

Do not create feature-specific badge styles.

---

# Cards

Cards should be used consistently.

Recommended usage:

```txt
Dashboard Metrics
Summary Information
Detail Views
```

Avoid nested card structures when possible.

---

# Tables

Tables are a primary UI pattern in this application.

Requirements:

- Responsive
- Loading State
- Empty State
- Error State

Large datasets must use pagination.

Use a shared DataTable abstraction.

---

# Forms

Forms should use shared form components.

Examples:

```txt
FormInput
FormSelect
FormTextarea
FormDatePicker
```

Maintain consistent spacing and validation styling.

---

# Dialogs

Dialogs should:

- Have clear titles
- Have clear actions
- Follow consistent sizing

Examples:

```txt
Small
Medium
Large
```

Avoid arbitrary dialog sizes.

---

# Responsive Design

The application must support:

```txt
Desktop
Tablet
Mobile
```

Primary focus:

```txt
Desktop First
```

since this is an administrative platform.

However, mobile usability should remain functional.

---

# Breakpoints

Use Tailwind breakpoints.

Examples:

```txt
sm:
md:
lg:
xl:
2xl:
```

Avoid custom breakpoint systems.

---

# Loading States

Every async interface must display loading feedback.

Preferred:

```txt
Skeletons
```

Acceptable:

```txt
Spinner
```

Avoid blank screens.

---

# Empty States

Every collection page must support empty states.

Example:

```txt
No students found.

Create a student to get started.
```

Empty states should be informative.

---

# Error States

Use a shared ErrorState component.

Requirements:

- Friendly messaging
- Consistent styling
- Recovery action when possible

Avoid raw backend error messages.

---

# Icons

Use a single icon library.

Recommended:

```txt
Lucide React
```

Avoid mixing icon libraries.

---

# Dark Mode

The application should support dark mode through theme variables.

Rules:

- Never hardcode colors
- Use theme tokens
- Ensure contrast remains accessible

Dark mode support should come automatically through the design system.

---

# Accessibility

All interactive elements must:

- Have focus states
- Be keyboard accessible
- Use semantic HTML
- Have sufficient color contrast

Accessibility is required.

---

# Animations

Animations should be subtle.

Allowed:

- Dialog transitions
- Dropdown transitions
- Hover feedback
- Toast animations

Avoid:

- Excessive motion
- Decorative animations
- Large animated layouts

This is an administrative application.

---

# Dashboard Consistency

All dashboard pages should follow a common structure.

Example:

```txt
PageHeader
↓
Filters
↓
Content
↓
Actions
```

Users should not need to relearn navigation between modules.

---

# Shared UI Patterns

Before creating new UI patterns:

1. Search existing components.
2. Search shared components.
3. Search shadcn components.
4. Reuse existing patterns.

Consistency is preferred over uniqueness.

---

# AI Agent Rules

Before styling a component:

1. Search for similar components.
2. Reuse existing layouts.
3. Reuse shared components.
4. Use Tailwind utilities.
5. Follow spacing standards.

Never:

- Introduce a new design language.
- Hardcode business colors.
- Create feature-specific styling systems.
- Mix UI libraries.

Always:

- Use shadcn/ui first.
- Use shared patterns.
- Follow design tokens.
- Maintain visual consistency.
