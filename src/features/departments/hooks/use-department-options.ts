import { useQuery } from "@tanstack/react-query";

import { getDepartmentOptions } from "../services/department.service";

export function useDepartmentOptions() {
  return useQuery({
    queryKey: ["department-options"],
    queryFn: getDepartmentOptions,
  });
}
