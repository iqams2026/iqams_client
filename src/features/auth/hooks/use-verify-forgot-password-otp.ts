import { useMutation } from "@tanstack/react-query";

import { verifyForgotPasswordOtp } from "../services/forgot-password.service";

export function useVerifyForgotPasswordOtp() {
  return useMutation({
    mutationFn: verifyForgotPasswordOtp,
  });
}
