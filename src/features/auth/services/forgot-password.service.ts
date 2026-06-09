import { apiClient } from "@/lib/api-client";

import type {
  ApiResourceResponse,
  AuthRole,
  ResetForgotPasswordResponse,
  SendForgotPasswordOtpResponse,
  VerifyForgotPasswordOtpResponse,
} from "../types/forgot-password";

export async function sendForgotPasswordOtp(input: {
  email: string;
  role: AuthRole;
}) {
  const response = await apiClient.post<
    ApiResourceResponse<SendForgotPasswordOtpResponse>
  >("/api/v1/auth/forgot-password/send-otp", input);

  return response.data.data;
}

export async function verifyForgotPasswordOtp(input: {
  email: string;
  otp: string;
  role: AuthRole;
}) {
  const response = await apiClient.post<
    ApiResourceResponse<VerifyForgotPasswordOtpResponse>
  >("/api/v1/auth/forgot-password/verify-otp", input);

  return response.data.data;
}

export async function resetForgotPassword(input: {
  email: string;
  newPassword: string;
  role: AuthRole;
  verificationId: string;
}) {
  const response = await apiClient.post<
    ApiResourceResponse<ResetForgotPasswordResponse>
  >("/api/v1/auth/forgot-password/reset-password", input);

  return response.data.data;
}
