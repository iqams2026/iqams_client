import { z } from "zod";

import type { AuthRole } from "../types/forgot-password";

export const authRoleOptions = [
  "ADMINISTRATOR",
  "IQAC",
  "HOD",
  "FACULTY",
] as const satisfies readonly AuthRole[];

export const forgotPasswordEmailSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  role: z.enum(authRoleOptions),
});

export const forgotPasswordOtpSchema = z.object({
  otp: z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit OTP."),
});

export const forgotPasswordResetSchema = z
  .object({
    confirmPassword: z
      .string()
      .min(8, "Confirm password is required."),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters."),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type ForgotPasswordEmailData = z.infer<
  typeof forgotPasswordEmailSchema
>;
export type ForgotPasswordOtpData = z.infer<typeof forgotPasswordOtpSchema>;
export type ForgotPasswordResetData = z.infer<
  typeof forgotPasswordResetSchema
>;
