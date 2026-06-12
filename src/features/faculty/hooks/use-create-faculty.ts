import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createFaculty } from "../services/faculty.service";

export function useCreateFaculty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createFaculty,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["faculty"],
      });
    },
  });
}
