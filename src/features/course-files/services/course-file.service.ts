import { apiClient } from "@/lib/api-client";

import type {
  ApiResourceResponse,
  CourseFile,
  UpsertCourseFileRequest,
} from "../types/course-file";
import type {
  CourseOutcome,
  CourseOutcomeRequest,
  UpdateCourseOutcomeRequest,
} from "../types/course-outcome";

export async function getCourseFile(courseId: string) {
  const response = await apiClient.get<ApiResourceResponse<CourseFile | null>>(
    "/api/v1/course-files",
    {
      params: {
        courseId,
      },
    },
  );

  return response.data.data;
}

export async function upsertCourseFile(input: UpsertCourseFileRequest) {
  const response = await apiClient.put<ApiResourceResponse<CourseFile>>(
    "/api/v1/course-files",
    input,
  );

  return response.data.data;
}

export async function getCourseOutcomes(courseId: string) {
  const response = await apiClient.get<ApiResourceResponse<CourseOutcome[]>>(
    "/api/v1/course-files/outcomes",
    {
      params: {
        courseId,
      },
    },
  );

  return response.data.data;
}

export async function createCourseOutcome(input: CourseOutcomeRequest) {
  const response = await apiClient.post<ApiResourceResponse<CourseOutcome>>(
    "/api/v1/course-files/outcomes",
    input,
  );

  return response.data.data;
}

export async function updateCourseOutcome(input: UpdateCourseOutcomeRequest) {
  const response = await apiClient.patch<ApiResourceResponse<CourseOutcome>>(
    `/api/v1/course-files/outcomes/${input.id}`,
    {
      bloomTaxonomyLevel: input.bloomTaxonomyLevel,
      statement: input.statement,
    },
  );

  return response.data.data;
}

export async function deleteCourseOutcome(id: string) {
  const response = await apiClient.delete<ApiResourceResponse<CourseOutcome>>(
    `/api/v1/course-files/outcomes/${id}`,
  );

  return response.data.data;
}
