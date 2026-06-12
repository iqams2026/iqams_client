import { useMutation } from "@tanstack/react-query";

import { verifyHodOtp } from "../services/hod.service";

export function useVerifyHodOtp() {
  return useMutation({
    mutationFn: verifyHodOtp,
  });
}
