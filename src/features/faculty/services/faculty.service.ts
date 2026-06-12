import { apiClient } from "@/lib/api-client";

import type {
  ApiCollectionResponse,
  ApiResourceResponse,
  CreateFacultyRequest,
  Faculty,
  FacultyListParams,
} from "../types/faculty";

export async function getFaculty(params: FacultyListParams) {
  const response = await apiClient.get<ApiCollectionResponse<Faculty[]>>(
    "/api/v1/faculty",
    {
      params,
    },
  );

  return response.data;
}

export async function createFaculty(input: CreateFacultyRequest) {
  const response = await apiClient.post<ApiResourceResponse<Faculty>>(
    "/api/v1/faculty",
    input,
  );

  return response.data.data;
}

export async function sendFacultyOtp(email: string) {
  const response = await apiClient.post<ApiResourceResponse<{ expiresAt: string }>>(
    "/api/v1/faculty/send-otp",
    {
      email,
    },
  );

  return response.data.data;
}

export async function verifyFacultyOtp(input: { email: string; otp: string }) {
  const response = await apiClient.post<
    ApiResourceResponse<{ verificationId: string }>
  >("/api/v1/faculty/verify-otp", input);

  return response.data.data;
}
