export type BloomTaxonomyLevel =
  | "Remember"
  | "Understand"
  | "Apply"
  | "Analyze"
  | "Evaluate"
  | "Create";

export type CourseOutcome = {
  bloomTaxonomyLevel: BloomTaxonomyLevel | null;
  code: string;
  courseId: string;
  createdAt: string;
  id: string;
  statement: string;
  updatedAt: string;
};

export type CourseOutcomeRequest = {
  bloomTaxonomyLevel: BloomTaxonomyLevel;
  courseId: string;
  statement: string;
};

export type UpdateCourseOutcomeRequest = {
  bloomTaxonomyLevel: BloomTaxonomyLevel;
  id: string;
  statement: string;
};
