import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateHodStatus } from "../services/hod.service";

export function useUpdateHodStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateHodStatus,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["hods"],
      });
    },
  });
}
