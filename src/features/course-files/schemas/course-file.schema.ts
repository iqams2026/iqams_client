import { z } from "zod";

const optionalText = z.string().max(5000).optional();

export const courseFileSchema = z.object({
  academicYearId: z.string().optional(),
  assessmentPlan: optionalText,
  coPoMapping: optionalText,
  courseContent: optionalText,
  courseInstructorDetails: optionalText,
  courseObjectives: optionalText,
  courseOutcomes: optionalText,
  externalResultAnalysis: optionalText,
  internalResultAnalysis: optionalText,
  labPrograms: optionalText,
  lectureNotes: optionalText,
  lessonPlan: optionalText,
  markSheet: optionalText,
  prerequisites: optionalText,
  sampleAnswerPapers: optionalText,
  schemeAndSolutions: optionalText,
  studentList: optionalText,
  syllabus: optionalText,
  syllabusCopy: optionalText,
  teachingMethods: optionalText,
  testPapers: optionalText,
  timetable: optionalText,
  universityQuestionPapers: optionalText,
});

export type CourseFileFormData = z.infer<typeof courseFileSchema>;
