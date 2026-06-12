import { useQuery } from "@tanstack/react-query";

import { getMyCourses } from "../services/course.service";
import type { CourseListParams } from "../types/course";

export function useMyCourses(params: CourseListParams) {
  return useQuery({
    queryFn: () => getMyCourses(params),
    queryKey: ["my-courses", params],
  });
}
