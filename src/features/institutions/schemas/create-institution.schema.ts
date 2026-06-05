import { z } from "zod";

import {
  institutionTypeOptions,
  ownershipTypeOptions,
} from "../types/institution";

const currentYear = new Date().getFullYear();

export const createInstitutionFormSchema = z.object({
  establishmentYear: z
    .number()
    .int("Enter a whole year.")
    .min(1800, "Year must be 1800 or later.")
    .max(currentYear, "Year cannot be in the future."),
  institutionType: z.enum(institutionTypeOptions),
  iqacConfirmPassword: z
    .string()
    .min(8, "Confirm password is required."),
  iqacEmail: z.string().trim().email("Enter a valid IQAC email address."),
  iqacName: z.string().trim().min(1, "IQAC name is required.").max(200),
  iqacOtpVerificationId: z
    .string()
    .min(1, "Please verify the IQAC email before saving."),
  iqacPassword: z
    .string()
    .min(8, "IQAC password must be at least 8 characters."),
  name: z.string().trim().min(1, "Institution name is required.").max(200),
  ownershipType: z.enum(ownershipTypeOptions),
}).refine((data) => data.iqacPassword === data.iqacConfirmPassword, {
  message: "Passwords do not match.",
  path: ["iqacConfirmPassword"],
});

export type CreateInstitutionFormData = z.infer<
  typeof createInstitutionFormSchema
>;
