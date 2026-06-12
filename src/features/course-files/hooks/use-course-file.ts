import { useQuery } from "@tanstack/react-query";

import { getCourseFile } from "../services/course-file.service";

export function useCourseFile(courseId: string) {
  return useQuery({
    enabled: Boolean(courseId),
    queryFn: () => getCourseFile(courseId),
    queryKey: ["course-file", courseId],
  });
}
