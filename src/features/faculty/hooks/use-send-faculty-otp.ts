import { useMutation } from "@tanstack/react-query";

import { sendFacultyOtp } from "../services/faculty.service";

export function useSendFacultyOtp() {
  return useMutation({
    mutationFn: sendFacultyOtp,
  });
}
