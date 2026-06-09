import { useMutation } from "@tanstack/react-query";

import { resetForgotPassword } from "../services/forgot-password.service";

export function useResetForgotPassword() {
  return useMutation({
    mutationFn: resetForgotPassword,
  });
}
