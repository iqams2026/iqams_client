import { useQuery } from "@tanstack/react-query";

import { getHodDepartmentOptions } from "../services/hod.service";

export function useHodDepartments() {
  return useQuery({
    queryKey: ["hod-departments"],
    queryFn: getHodDepartmentOptions,
  });
}
