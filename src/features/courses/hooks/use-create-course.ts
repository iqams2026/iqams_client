import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createCourse } from "../services/course.service";

export function useCreateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCourse,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["courses"] });
    },
  });
}
