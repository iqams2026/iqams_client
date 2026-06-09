import { z } from "zod";

export const departmentFormSchema = z.object({
  name: z.string().trim().min(1, "Department name is required.").max(200),
});

export type DepartmentFormData = z.infer<typeof departmentFormSchema>;
