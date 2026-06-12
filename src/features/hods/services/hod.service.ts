import { apiClient } from "@/lib/api-client";

import type {
  ApiCollectionResponse,
  ApiResourceResponse,
  CreateHodRequest,
  DepartmentOption,
  Hod,
  HodListParams,
  UpdateHodRequest,
} from "../types/hod";

export async function getHods(params: HodListParams) {
  const response = await apiClient.get<ApiCollectionResponse<Hod[]>>(
    "/api/v1/hods",
    {
      params,
    },
  );

  return response.data;
}

export async function getHodDepartmentOptions() {
  const response = await apiClient.get<ApiResourceResponse<DepartmentOption[]>>(
    "/api/v1/hods/departments",
  );

  return response.data.data;
}

export async function createHod(input: CreateHodRequest) {
  const response = await apiClient.post<ApiResourceResponse<Hod>>(
    "/api/v1/hods",
    input,
  );

  return response.data.data;
}

export async function sendHodOtp(email: string) {
  const response = await apiClient.post<ApiResourceResponse<{ expiresAt: string }>>(
    "/api/v1/hods/send-otp",
    {
      email,
    },
  );

  return response.data.data;
}

export async function verifyHodOtp(input: { email: string; otp: string }) {
  const response = await apiClient.post<
    ApiResourceResponse<{ verificationId: string }>
  >("/api/v1/hods/verify-otp", input);

  return response.data.data;
}

export async function updateHod(input: {
  id: string;
  values: UpdateHodRequest;
}) {
  const response = await apiClient.patch<ApiResourceResponse<Hod>>(
    `/api/v1/hods/${input.id}`,
    input.values,
  );

  return response.data.data;
}

export async function updateHodStatus(input: {
  id: string;
  isActive: boolean;
}) {
  const response = await apiClient.patch<ApiResourceResponse<Hod>>(
    `/api/v1/hods/${input.id}/status`,
    {
      isActive: input.isActive,
    },
  );

  return response.data.data;
}
