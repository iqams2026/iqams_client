import { useMutation } from "@tanstack/react-query";

import { sendHodOtp } from "../services/hod.service";

export function useSendHodOtp() {
  return useMutation({
    mutationFn: sendHodOtp,
  });
}
