import { apiClient } from "@/lib/api-client";

import type {
  AcademicYear,
  AcademicYearRequest,
  ApiResourceResponse,
} from "../types/academic-year";

export async function getAcademicYears() {
  const response = await apiClient.get<ApiResourceResponse<AcademicYear[]>>(
    "/api/v1/academic-years",
  );

  return response.data.data;
}

export async function setCurrentAcademicYear(input: AcademicYearRequest) {
  const response = await apiClient.put<ApiResourceResponse<AcademicYear[]>>(
    "/api/v1/academic-years/current",
    input,
  );

  return response.data.data;
}
