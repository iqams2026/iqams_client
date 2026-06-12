import { useMutation, useQueryClient } from "@tanstack/react-query";

import { assignCourseFaculty } from "../services/course.service";

export function useAssignCourseFaculty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: assignCourseFaculty,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["courses"] });
    },
  });
}
