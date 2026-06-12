import { useQuery } from "@tanstack/react-query";

import { getAcademicYears } from "../services/academic-year.service";

export function useAcademicYears() {
  return useQuery({
    queryKey: ["academic-years"],
    queryFn: getAcademicYears,
  });
}
