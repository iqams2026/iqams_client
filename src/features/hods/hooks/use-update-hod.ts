import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateHod } from "../services/hod.service";

export function useUpdateHod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateHod,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["hods"],
      });
    },
  });
}
