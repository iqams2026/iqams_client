import { useMutation } from "@tanstack/react-query";

import { verifyIqacOtp } from "../services/institution.service";

export function useVerifyIqacOtp() {
  return useMutation({
    mutationFn: verifyIqacOtp,
  });
}
