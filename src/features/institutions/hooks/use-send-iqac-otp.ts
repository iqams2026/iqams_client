import { useMutation } from "@tanstack/react-query";

import { sendIqacOtp } from "../services/institution.service";

export function useSendIqacOtp() {
  return useMutation({
    mutationFn: sendIqacOtp,
  });
}
