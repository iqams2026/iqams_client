import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createHod } from "../services/hod.service";

export function useCreateHod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createHod,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["hods"],
      });
    },
  });
}
