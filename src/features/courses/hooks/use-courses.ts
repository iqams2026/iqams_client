import { useQuery } from "@tanstack/react-query";

import { getCourses } from "../services/course.service";
import type { CourseListParams } from "../types/course";

export function useCourses(params: CourseListParams) {
  return useQuery({
    queryFn: () => getCourses(params),
    queryKey: ["courses", params],
  });
}
