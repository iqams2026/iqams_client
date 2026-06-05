import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createInstitution } from "../services/institution.service";

export function useCreateInstitution() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createInstitution,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["institutions"],
      });
    },
  });
}
