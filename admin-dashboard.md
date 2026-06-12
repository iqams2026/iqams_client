# Admin Dashboard Work Log and Plan

## What Has Been Added To The Admin Dashboard

The admin dashboard now has a real Institutions section connected to the sidebar.

Implemented items:

- Added an `Institutions` sidebar navigation link.
- Added the `/institutions` page.
- Added an `Add Institution` form.
- Added an `Existing Institutions` table.
- Connected the client to the backend through a centralized Axios API client.
- Added TanStack Query hooks for reading and creating institutions.
- Added backend Institution APIs:
  - `GET /api/v1/institutions`
  - `POST /api/v1/institutions`
- Added pagination and search support for institutions.
- Added backend validation using Zod.
- Added admin-only API access using a backend-issued API token.
- Updated the Institution Type display label:
  - `NON_AUTONOMOUS` displays as `Non-Autonomous (Affiliated)`.
- Added role-based login routing:
  - `ADMINISTRATOR` users go to `/dashboard`.
  - `IQAC` users go to `/iqac-dashboard`.
- Added an IQAC dashboard for users whose database role is `IQAC`.

Current institution form fields:

- Institution Name
- Institution Type
- Ownership Type
- Establishment Year

The Institution Prisma model is used without changing `schema.prisma`.

## Added: IQAC Username, Password, Confirm Password, And OTP Verification

The Add Institution form now includes IQAC login creation.

Added IQAC fields:

- IQAC Name
- IQAC Username / Email
- Password
- Confirm Password
- Email OTP

Password and Confirm Password use the shared eye-button password input so the admin can show or hide each value while entering IQAC credentials.

The admin must send and verify an OTP before saving the institution.

After the IQAC user is created, the IQAC user can sign in from the normal login page using the stored email and password. The login flow reads the `User.role` from the database and redirects IQAC users to `/iqac-dashboard`.

### Database Approach

Use the existing `User` table for IQAC credentials.

Existing `User` fields that will be used:

- `email` for IQAC username/login email
- `passwordHash` for the hashed password
- `fullName` for the IQAC user name
- `role` set to `IQAC`
- `isActive` set to `true`
- `createdById` set to the logged-in admin user id

Passwords must not be stored directly. The backend should hash the password using the existing `hashPassword()` utility before saving it.

OTP verification is stored in the new `EmailOtpVerification` table.

OTP fields:

- `email`
- `purpose`
- `otpHash`
- `attempts`
- `expiresAt`
- `verifiedAt`
- `consumedAt`

### Backend Plan

The Institution create API now accepts:

- `iqacName`
- `iqacEmail`
- `iqacPassword`
- `iqacConfirmPassword`
- `iqacOtpVerificationId`

OTP endpoints:

- `POST /api/v1/institutions/iqac/send-otp`
- `POST /api/v1/institutions/iqac/verify-otp`

Validation rules:

- `iqacName` is required.
- `iqacEmail` must be a valid email.
- `iqacPassword` must be at least 8 characters.
- `iqacConfirmPassword` must match `iqacPassword`.
- IQAC email must be verified by OTP before institution creation.
- `iqacEmail` must be unique in the `User` table.

Service behavior:

- Send OTP through SMTP using Nodemailer.
- Store only the OTP hash in the database.
- Verify OTP before account creation.
- Create the Institution and IQAC user with role `IQAC`.
- Use a Prisma transaction so both records are saved together.
- Consume the verified OTP after successful creation.
- If IQAC user creation fails, the institution creation does not partially complete.

API response should include:

- Created institution details.
- Created IQAC user details without password or password hash.

### Frontend Implementation

The `Add Institution` form has a new IQAC login section.

New fields:

- IQAC Name
- IQAC Username / Email
- IQAC Password
- Confirm Password
- OTP

UI behavior:

- Keep the fields in the same Add Institution form.
- Disable the submit button while saving.
- Show validation errors next to each field.
- Provide a show/hide eye button for each password field.
- Let the admin send OTP to the IQAC email.
- Let the admin verify OTP before saving.
- On success, reset the whole form.
- Refresh the Existing Institutions table.

The form should still submit through:

```txt
InstitutionForm
useCreateInstitution
institution.service.ts
api-client.ts
POST /api/v1/institutions
```

### Security Notes

- Never store plain text passwords.
- Never store plain text OTPs.
- Never return `passwordHash` to the frontend.
- Keep the API admin-only.
- Store IQAC credentials in the `User` table, not in the `Institution` table.
- SMTP must be configured with `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM`.

### Test Plan

Server checks:

- `npm run build`
- Create institution with IQAC credentials.
- Confirm a `User` row is created with role `IQAC`.
- Confirm `passwordHash` is stored instead of the plain password.
- Confirm duplicate IQAC email is rejected.
- Confirm missing or invalid IQAC fields are rejected.

Client checks:

- `npm run lint`
- `npm run build`
- Confirm the Add Institution form shows IQAC fields.
- Confirm validation messages appear correctly.
- Confirm successful save refreshes the institutions table.

## Assumptions

- IQAC username will be stored as `User.email` because the current schema does not have a separate username field.
- No Prisma schema change is required for the first implementation.
- The IQAC user will not be directly related to the Institution in v1 unless a new relation is later added to the schema.
