import { useQuery } from "@tanstack/react-query";

import { getCourseOutcomes } from "../services/course-file.service";

export function useCourseOutcomes(courseId: string) {
  return useQuery({
    enabled: Boolean(courseId),
    queryFn: () => getCourseOutcomes(courseId),
    queryKey: ["course-outcomes", courseId],
  });
}
