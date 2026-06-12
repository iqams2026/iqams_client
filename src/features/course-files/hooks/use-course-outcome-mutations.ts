import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  createCourseOutcome,
  deleteCourseOutcome,
  updateCourseOutcome,
} from "../services/course-file.service";

export function useCreateCourseOutcome() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCourseOutcome,
    onSuccess: (courseOutcome) => {
      void queryClient.invalidateQueries({
        queryKey: ["course-outcomes", courseOutcome.courseId],
      });
    },
  });
}

export function useUpdateCourseOutcome() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCourseOutcome,
    onSuccess: (courseOutcome) => {
      void queryClient.invalidateQueries({
        queryKey: ["course-outcomes", courseOutcome.courseId],
      });
    },
  });
}

export function useDeleteCourseOutcome() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCourseOutcome,
    onSuccess: (courseOutcome) => {
      void queryClient.invalidateQueries({
        queryKey: ["course-outcomes", courseOutcome.courseId],
      });
    },
  });
}
