import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteDepartment } from "../services/department.service";

export function useDeleteDepartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteDepartment,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["departments"] }),
        queryClient.invalidateQueries({ queryKey: ["department-options"] }),
        queryClient.invalidateQueries({ queryKey: ["hod-departments"] }),
      ]);
    },
  });
}
