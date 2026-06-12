import { z } from "zod";

export const createHodFormSchema = z.object({
  address: z.string().trim().max(500, "Address must be 500 characters or less.").optional(),
  confirmPassword: z.string().min(8, "Confirm password is required."),
  departmentId: z.string().min(1, "Select a department."),
  email: z.string().trim().email("Enter a valid email address."),
  employeeCode: z.string().trim().min(1, "Employee code is required.").max(50),
  fullName: z.string().trim().min(1, "Full name is required.").max(200),
  hodOtpVerificationId: z.string().uuid("Please verify the HOD email before saving."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  phone: z.string().trim().min(7, "Phone number is required.").max(30),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export const updateHodFormSchema = z.object({
  address: z.string().trim().max(500, "Address must be 500 characters or less.").optional(),
  departmentId: z.string().min(1, "Select a department."),
  email: z.string().trim().email("Enter a valid email address."),
  employeeCode: z.string().trim().min(1, "Employee code is required.").max(50),
  fullName: z.string().trim().min(1, "Full name is required.").max(200),
  phone: z.string().trim().min(7, "Phone number is required.").max(30),
});

export type CreateHodFormData = z.infer<typeof createHodFormSchema>;
export type UpdateHodFormData = z.infer<typeof updateHodFormSchema>;
