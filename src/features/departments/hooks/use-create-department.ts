import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createDepartment } from "../services/department.service";

export function useCreateDepartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createDepartment,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["departments"] }),
        queryClient.invalidateQueries({ queryKey: ["department-options"] }),
        queryClient.invalidateQueries({ queryKey: ["hod-departments"] }),
      ]);
    },
  });
}
