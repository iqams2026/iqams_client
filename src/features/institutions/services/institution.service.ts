import { apiClient } from "@/lib/api-client";

import type {
  ApiCollectionResponse,
  ApiResourceResponse,
  CreateInstitutionRequest,
  CreateInstitutionResponse,
  Institution,
  InstitutionListParams,
} from "../types/institution";

export async function getInstitutions(params: InstitutionListParams) {
  const response = await apiClient.get<ApiCollectionResponse<Institution[]>>(
    "/api/v1/institutions",
    {
      params,
    },
  );

  return response.data;
}

export async function createInstitution(input: CreateInstitutionRequest) {
  const response = await apiClient.post<
    ApiResourceResponse<CreateInstitutionResponse>
  >(
    "/api/v1/institutions",
    input,
  );

  return response.data.data;
}

export async function sendIqacOtp(email: string) {
  const response = await apiClient.post<
    ApiResourceResponse<{ expiresAt: string }>
  >("/api/v1/institutions/iqac/send-otp", {
    email,
  });

  return response.data.data;
}

export async function verifyIqacOtp(input: { email: string; otp: string }) {
  const response = await apiClient.post<
    ApiResourceResponse<{ verificationId: string }>
  >("/api/v1/institutions/iqac/verify-otp", input);

  return response.data.data;
}
