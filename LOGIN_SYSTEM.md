# Feature Created by Soumita Gupta
# IQAMS Login System

## Overview

The IQAMS login system uses NextAuth Credentials authentication. Users sign in
with email and password. The email is treated as the user ID.

NextAuth runs inside the Next.js client app, while password validation is owned
by the Express backend.

## Login Flow

1. The user opens `/login`.
2. The user selects an access role for the dashboard route.
3. The user enters email and password.
   The password field includes an eye button to show or hide the value before submission.
4. NextAuth calls the backend:

```txt
POST http://localhost:5000/api/v1/auth/login
```

5. The backend validates the credentials against the `User` table.
6. The backend returns the authenticated user and an API access token for protected backend requests.
7. NextAuth stores the authenticated user and API access token in a JWT session.
8. The user is redirected to the dashboard for the authenticated role:

```txt
ADMINISTRATOR -> /dashboard
IQAC -> /iqac-dashboard
HOD -> /hod-dashboard
FACULTY -> /faculty-dashboard
```

## Important Files

```txt
src/auth.ts
```

Defines the NextAuth Credentials provider.

```txt
src/app/api/auth/[...nextauth]/route.ts
```

Defines the NextAuth API route handlers.

```txt
src/features/auth/components/login-form.tsx
```

Defines the role selector, email/password form, password visibility button, and
role-based dashboard redirect.

```txt
src/components/shared/password-input.tsx
```

Defines the reusable password input with the working show/hide eye button used by login and account-creation forms.

```txt
../server/src/modules/auth
```

Defines backend login validation.

## Environment Variables

Create or update `client/.env`:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-generated-secret
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Create or update `server/.env`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/iqams
CLIENT_URL=http://localhost:3000
API_TOKEN_SECRET=your-generated-api-token-secret
```

`SQL_DATABASE` is still accepted by the server as a fallback, but
`DATABASE_URL` is the preferred name.

## Password Hash Format

The backend expects `User.passwordHash` values in this format:

```txt
scrypt$<keyLength>$<salt>$<hexHash>
```

The current verifier uses Node's built-in `scryptSync` and constant-time hash
comparison.

## Verification

Run:

```bash
npm run lint
npm run build
```

Run `npm run prisma:generate` after changing `server/prisma/schema.prisma`.
