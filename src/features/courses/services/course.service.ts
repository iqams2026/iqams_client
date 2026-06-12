import { apiClient } from "@/lib/api-client";

import type {
  ApiCollectionResponse,
  ApiResourceResponse,
  AssignCourseFacultyRequest,
  Course,
  CourseFacultyOption,
  CourseListParams,
  CreateCourseRequest,
} from "../types/course";

export async function getCourses(params: CourseListParams) {
  const response = await apiClient.get<ApiCollectionResponse<Course[]>>(
    "/api/v1/courses",
    {
      params,
    },
  );

  return response.data;
}

export async function getMyCourses(params: CourseListParams) {
  const response = await apiClient.get<ApiCollectionResponse<Course[]>>(
    "/api/v1/courses/my",
    {
      params,
    },
  );

  return response.data;
}

export async function getCourseFacultyOptions() {
  const response = await apiClient.get<
    ApiResourceResponse<CourseFacultyOption[]>
  >("/api/v1/courses/faculty-options");

  return response.data.data;
}

export async function createCourse(input: CreateCourseRequest) {
  const response = await apiClient.post<ApiResourceResponse<Course>>(
    "/api/v1/courses",
    input,
  );

  return response.data.data;
}

export async function assignCourseFaculty(input: AssignCourseFacultyRequest) {
  const response = await apiClient.patch<ApiResourceResponse<Course>>(
    `/api/v1/courses/${input.courseId}/faculty`,
    {
      facultyId: input.facultyId,
    },
  );

  return response.data.data;
}
