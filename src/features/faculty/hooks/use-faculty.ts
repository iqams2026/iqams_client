import { useQuery } from "@tanstack/react-query";

import { getFaculty } from "../services/faculty.service";
import type { FacultyListParams } from "../types/faculty";

export function useFaculty(params: FacultyListParams) {
  return useQuery({
    queryFn: () => getFaculty(params),
    queryKey: ["faculty", params],
  });
}
