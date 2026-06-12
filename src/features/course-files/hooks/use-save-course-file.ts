import { useMutation, useQueryClient } from "@tanstack/react-query";

import { upsertCourseFile } from "../services/course-file.service";

export function useSaveCourseFile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: upsertCourseFile,
    onSuccess: (courseFile) => {
      void queryClient.invalidateQueries({
        queryKey: ["course-file", courseFile.courseId],
      });
    },
  });
}
