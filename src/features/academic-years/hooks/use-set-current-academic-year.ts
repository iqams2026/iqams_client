import { useMutation, useQueryClient } from "@tanstack/react-query";

import { setCurrentAcademicYear } from "../services/academic-year.service";

export function useSetCurrentAcademicYear() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: setCurrentAcademicYear,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["academic-years"] });
    },
  });
}
