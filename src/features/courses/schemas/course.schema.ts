import { z } from "zod";

export const createCourseSchema = z.object({
  courseCode: z.string().trim().min(1, "Course code is required.").max(50),
  courseTitle: z.string().trim().min(1, "Course title is required.").max(200),
  credits: z.number().positive("Credits must be greater than 0.").max(50),
  facultyId: z.string().optional(),
});

export type CreateCourseFormData = z.infer<typeof createCourseSchema>;
