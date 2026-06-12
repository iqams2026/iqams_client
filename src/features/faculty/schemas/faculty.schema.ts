import { z } from "zod";

export const facultyDesignationOptions = [
  "PROFESSOR",
  "ASSOCIATE_PROFESSOR",
  "ASSISTANT_PROFESSOR",
  "DEAN",
  "PRINCIPAL",
] as const;

export const createFacultyFormSchema = z.object({
  address: z.string().trim().max(500, "Address must be 500 characters or less.").optional(),
  confirmPassword: z.string().min(8, "Confirm password is required."),
  designation: z.enum(facultyDesignationOptions),
  email: z.string().trim().email("Enter a valid email address."),
  employeeCode: z.string().trim().min(1, "Employee code is required.").max(50),
  facultyOtpVerificationId: z.string().uuid("Please verify the faculty email before saving."),
  fullName: z.string().trim().min(1, "Full name is required.").max(200),
  password: z.string().min(8, "Password must be at least 8 characters."),
  phone: z.string().trim().min(7, "Phone number is required.").max(30),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export type CreateFacultyFormData = z.infer<typeof createFacultyFormSchema>;
