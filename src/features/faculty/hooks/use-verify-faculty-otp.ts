import { useMutation } from "@tanstack/react-query";

import { verifyFacultyOtp } from "../services/faculty.service";

export function useVerifyFacultyOtp() {
  return useMutation({
    mutationFn: verifyFacultyOtp,
  });
}
