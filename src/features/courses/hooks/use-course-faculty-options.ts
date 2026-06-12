import { useQuery } from "@tanstack/react-query";

import { getCourseFacultyOptions } from "../services/course.service";

export function useCourseFacultyOptions() {
  return useQuery({
    queryFn: getCourseFacultyOptions,
    queryKey: ["course-faculty-options"],
  });
}
