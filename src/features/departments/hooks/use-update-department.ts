import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateDepartment } from "../services/department.service";

export function useUpdateDepartment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateDepartment,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["departments"] }),
        queryClient.invalidateQueries({ queryKey: ["department-options"] }),
        queryClient.invalidateQueries({ queryKey: ["hod-departments"] }),
        queryClient.invalidateQueries({ queryKey: ["hods"] }),
      ]);
    },
  });
}
