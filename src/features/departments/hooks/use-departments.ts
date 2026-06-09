import { useQuery } from "@tanstack/react-query";

import { getDepartments } from "../services/department.service";
import type { DepartmentListParams } from "../types/department";

export function useDepartments(params: DepartmentListParams) {
  return useQuery({
    queryKey: ["departments", params],
    queryFn: () => getDepartments(params),
  });
}
