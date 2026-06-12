export type AssignedFaculty = {
  email: string;
  fullName: string;
  id: string;
};

export type CourseDepartment = {
  id: string;
  name: string;
};

export type Course = {
  assignedFaculty: AssignedFaculty | null;
  courseCode: string;
  courseTitle: string;
  credits: number;
  department: CourseDepartment;
  departmentId: string;
  facultyId: string | null;
  id: string;
  programId: string | null;
  updatedAt: string;
};

export type CourseFacultyOption = {
  designation: string;
  email: string;
  fullName: string;
  id: string;
};

export type CourseListParams = {
  page: number;
  pageSize: number;
  search?: string;
};

export type CreateCourseRequest = {
  courseCode: string;
  courseTitle: string;
  credits: number;
  facultyId?: string | null;
};

export type AssignCourseFacultyRequest = {
  courseId: string;
  facultyId: string | null;
};

export type PaginationMeta = {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type ApiCollectionResponse<TData> = {
  success: true;
  data: TData;
  meta: PaginationMeta;
};

export type ApiResourceResponse<TData> = {
  success: true;
  data: TData;
};
