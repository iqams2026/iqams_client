export type ApiResourceResponse<TData> = {
  success: true;
  data: TData;
};

export type AuthRole = "ADMINISTRATOR" | "IQAC" | "HOD" | "FACULTY";

export type SendForgotPasswordOtpResponse = {
  expiresAt: string;
  message: string;
};

export type VerifyForgotPasswordOtpResponse = {
  verificationId: string;
};

export type ResetForgotPasswordResponse = {
  message: string;
};
