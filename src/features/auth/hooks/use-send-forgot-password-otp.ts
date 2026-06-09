import { useMutation } from "@tanstack/react-query";

import { sendForgotPasswordOtp } from "../services/forgot-password.service";

export function useSendForgotPasswordOtp() {
  return useMutation({
    mutationFn: sendForgotPasswordOtp,
  });
}
