import { apiClient } from "@/lib/api-client";

import type {
  ApiCollectionResponse,
  ApiResourceResponse,
  Department,
  DepartmentListParams,
  DepartmentOption,
  DepartmentRequest,
} from "../types/department";

export async function getDepartments(params: DepartmentListParams) {
  const response = await apiClient.get<ApiCollectionResponse<Department[]>>(
    "/api/v1/departments",
    {
      params,
    },
  );

  return response.data;
}

export async function getDepartmentOptions() {
  const response = await apiClient.get<
    ApiResourceResponse<DepartmentOption[]>
  >("/api/v1/departments/options");

  return response.data.data;
}

export async function createDepartment(input: DepartmentRequest) {
  const response = await apiClient.post<ApiResourceResponse<Department>>(
    "/api/v1/departments",
    input,
  );

  return response.data.data;
}

export async function updateDepartment(input: {
  id: string;
  values: DepartmentRequest;
}) {
  const response = await apiClient.patch<ApiResourceResponse<Department>>(
    `/api/v1/departments/${input.id}`,
    input.values,
  );

  return response.data.data;
}

export async function deleteDepartment(id: string) {
  const response = await apiClient.delete<ApiResourceResponse<Department>>(
    `/api/v1/departments/${id}`,
  );

  return response.data.data;
}
