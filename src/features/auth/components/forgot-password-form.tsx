"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import {
  ArrowLeft,
  CheckCircle2,
  GraduationCap,
  KeyRound,
  Mail,
  Shield,
  UserCog,
  Users,
} from "lucide-react";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { useResetForgotPassword } from "../hooks/use-reset-forgot-password";
import { useSendForgotPasswordOtp } from "../hooks/use-send-forgot-password-otp";
import { useVerifyForgotPasswordOtp } from "../hooks/use-verify-forgot-password-otp";
import {
  forgotPasswordEmailSchema,
  forgotPasswordOtpSchema,
  forgotPasswordResetSchema,
  type ForgotPasswordEmailData,
  type ForgotPasswordOtpData,
  type ForgotPasswordResetData,
} from "../schemas/forgot-password.schema";
import type { AuthRole } from "../types/forgot-password";

type ResetStep = "email" | "otp" | "password" | "success";
type AccessRole = {
  id: AuthRole;
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const accessRoles: AccessRole[] = [
  {
    id: "ADMINISTRATOR",
    title: "Administrator",
    description: "System settings & user coordination",
    icon: Shield,
  },
  {
    id: "IQAC",
    title: "IQAC",
    description: "Quality assurance & accreditation",
    icon: UserCog,
  },
  {
    id: "HOD",
    title: "HOD",
    description: "Departmental oversight & management",
    icon: Users,
  },
  {
    id: "FACULTY",
    title: "Faculty",
    description: "Academic records & assessment",
    icon: GraduationCap,
  },
];

export function ForgotPasswordForm() {
  const sendOtp = useSendForgotPasswordOtp();
  const verifyOtp = useVerifyForgotPasswordOtp();
  const resetPassword = useResetForgotPassword();
  const [step, setStep] = useState<ResetStep>("email");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<AuthRole>("ADMINISTRATOR");
  const [verificationId, setVerificationId] = useState("");
  const [formError, setFormError] = useState("");
  const emailForm = useForm<ForgotPasswordEmailData>({
    defaultValues: {
      email: "",
      role: "ADMINISTRATOR",
    },
    resolver: zodResolver(forgotPasswordEmailSchema),
  });
  const otpForm = useForm<ForgotPasswordOtpData>({
    defaultValues: {
      otp: "",
    },
    resolver: zodResolver(forgotPasswordOtpSchema),
  });
  const passwordForm = useForm<ForgotPasswordResetData>({
    defaultValues: {
      confirmPassword: "",
      newPassword: "",
    },
    resolver: zodResolver(forgotPasswordResetSchema),
  });
  const selectedResetRole = useWatch({
    control: emailForm.control,
    name: "role",
  });

  async function handleEmailSubmit(values: ForgotPasswordEmailData) {
    setFormError("");

    try {
      await sendOtp.mutateAsync(values);
    } catch (error) {
      setFormError(getForgotPasswordErrorMessage(error));
      return;
    }

    setEmail(values.email);
    setRole(values.role);
    setVerificationId("");
    otpForm.reset({ otp: "" });
    passwordForm.reset({
      confirmPassword: "",
      newPassword: "",
    });
    setStep("otp");
  }

  async function handleOtpSubmit(values: ForgotPasswordOtpData) {
    setFormError("");

    try {
      const result = await verifyOtp.mutateAsync({
        email,
        otp: values.otp,
        role,
      });

      setVerificationId(result.verificationId);
      setStep("password");
    } catch (error) {
      setFormError(getForgotPasswordErrorMessage(error));
    }
  }

  async function handlePasswordSubmit(values: ForgotPasswordResetData) {
    setFormError("");

    try {
      await resetPassword.mutateAsync({
        email,
        newPassword: values.newPassword,
        role,
        verificationId,
      });
    } catch (error) {
      setFormError(getForgotPasswordErrorMessage(error));
      return;
    }

    setStep("success");
  }

  return (
    <div className="w-full max-w-[33rem]">
      <Link
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-auth-text-muted transition hover:text-auth-panel-foreground"
        href="/login"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to sign in
      </Link>

      <div className="text-center">
        <h2 className="text-4xl font-bold tracking-normal text-auth-panel-foreground">
          Reset password
        </h2>
        <p className="mt-4 text-xl text-auth-text-muted">
          Verify your email with OTP before creating a new password
        </p>
      </div>

      <div className="mt-9 rounded-lg border border-border bg-auth-card p-5">
        <div className="mb-6 flex items-center gap-3">
          {["email", "otp", "password"].map((item, index) => (
            <span
              className={[
                "h-2 flex-1 rounded-full",
                isStepActive(step, item)
                  ? "bg-[#513cff]"
                  : "bg-auth-icon-bg",
              ].join(" ")}
              key={item}
              title={`Step ${index + 1}`}
            />
          ))}
        </div>

        {step === "email" ? (
          <form
            className="space-y-5"
            onSubmit={emailForm.handleSubmit(handleEmailSubmit)}
          >
            <div>
              <p className="mb-3 text-base font-semibold text-auth-panel-foreground">
                Access Role
              </p>
              <div
                className="grid gap-3 sm:grid-cols-2"
                role="radiogroup"
                aria-label="Access role"
              >
                {accessRoles.map((item) => {
                  const Icon = item.icon;
                  const isSelected = selectedResetRole === item.id;

                  return (
                    <button
                      aria-checked={isSelected}
                      className={[
                        "flex min-h-20 items-center gap-3 rounded-lg border-2 px-3 text-left transition focus:outline-none focus:ring-2 focus:ring-[#513cff] focus:ring-offset-2",
                        isSelected
                          ? "border-[#513cff] bg-auth-card-selected"
                          : "border-border bg-auth-panel hover:border-[#c6c6d2] hover:bg-auth-card-hover",
                      ].join(" ")}
                      key={item.id}
                      onClick={() => {
                        emailForm.setValue("role", item.id, {
                          shouldValidate: true,
                        });
                      }}
                      role="radio"
                      type="button"
                    >
                      <span
                        className={[
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                          isSelected
                            ? "bg-[#513cff] text-white"
                            : "bg-auth-icon-bg text-auth-icon-muted",
                        ].join(" ")}
                      >
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-sm font-bold text-auth-panel-foreground">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-xs text-auth-text-muted">
                          {item.description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="block">
              <span className="mb-2 block text-base font-semibold text-auth-panel-foreground">
                Account Email
              </span>
              <input
                autoComplete="email"
                className="h-12 w-full rounded-lg border border-border bg-auth-panel px-4 text-base text-auth-panel-foreground outline-none transition focus:border-[#513cff] focus:ring-2 focus:ring-[#513cff]/20"
                placeholder="you@institution.edu"
                type="email"
                {...emailForm.register("email")}
              />
              {emailForm.formState.errors.email ? (
                <span className="mt-2 block text-sm font-medium text-red-600">
                  {emailForm.formState.errors.email.message}
                </span>
              ) : null}
            </label>

            <button
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#513cff] px-4 text-base font-semibold text-white transition hover:bg-[#432fe0] disabled:cursor-not-allowed disabled:opacity-70"
              disabled={sendOtp.isPending}
              type="submit"
            >
              <Mail className="h-4 w-4" />
              {sendOtp.isPending ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        ) : null}

        {step === "otp" ? (
          <form
            className="space-y-5"
            onSubmit={otpForm.handleSubmit(handleOtpSubmit)}
          >
            <div>
              <p className="text-sm font-medium text-[#047857]">
                OTP has been sent to {email} for the {formatRoleLabel(role)} role.
              </p>
            </div>

            <label className="block">
              <span className="mb-2 block text-base font-semibold text-auth-panel-foreground">
                Email OTP
              </span>
              <input
                autoComplete="one-time-code"
                className="h-12 w-full rounded-lg border border-border bg-auth-panel px-4 text-base text-auth-panel-foreground outline-none transition focus:border-[#513cff] focus:ring-2 focus:ring-[#513cff]/20"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                type="text"
                {...otpForm.register("otp")}
              />
              {otpForm.formState.errors.otp ? (
                <span className="mt-2 block text-sm font-medium text-red-600">
                  {otpForm.formState.errors.otp.message}
                </span>
              ) : null}
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-auth-panel px-4 text-base font-semibold text-auth-panel-foreground transition hover:bg-auth-card-hover"
                onClick={() => setStep("email")}
                type="button"
              >
                Change email
              </button>
              <button
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#513cff] px-4 text-base font-semibold text-white transition hover:bg-[#432fe0] disabled:cursor-not-allowed disabled:opacity-70"
                disabled={verifyOtp.isPending}
                type="submit"
              >
                <CheckCircle2 className="h-4 w-4" />
                {verifyOtp.isPending ? "Verifying..." : "Verify OTP"}
              </button>
            </div>
          </form>
        ) : null}

        {step === "password" ? (
          <form
            className="space-y-5"
            onSubmit={passwordForm.handleSubmit(handlePasswordSubmit)}
          >
            <label className="block">
              <span className="mb-2 block text-base font-semibold text-auth-panel-foreground">
                New Password
              </span>
              <input
                autoComplete="new-password"
                className="h-12 w-full rounded-lg border border-border bg-auth-panel px-4 text-base text-auth-panel-foreground outline-none transition focus:border-[#513cff] focus:ring-2 focus:ring-[#513cff]/20"
                type="password"
                {...passwordForm.register("newPassword")}
              />
              {passwordForm.formState.errors.newPassword ? (
                <span className="mt-2 block text-sm font-medium text-red-600">
                  {passwordForm.formState.errors.newPassword.message}
                </span>
              ) : null}
            </label>

            <label className="block">
              <span className="mb-2 block text-base font-semibold text-auth-panel-foreground">
                Confirm Password
              </span>
              <input
                autoComplete="new-password"
                className="h-12 w-full rounded-lg border border-border bg-auth-panel px-4 text-base text-auth-panel-foreground outline-none transition focus:border-[#513cff] focus:ring-2 focus:ring-[#513cff]/20"
                type="password"
                {...passwordForm.register("confirmPassword")}
              />
              {passwordForm.formState.errors.confirmPassword ? (
                <span className="mt-2 block text-sm font-medium text-red-600">
                  {passwordForm.formState.errors.confirmPassword.message}
                </span>
              ) : null}
            </label>

            <button
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#513cff] px-4 text-base font-semibold text-white transition hover:bg-[#432fe0] disabled:cursor-not-allowed disabled:opacity-70"
              disabled={resetPassword.isPending}
              type="submit"
            >
              <KeyRound className="h-4 w-4" />
              {resetPassword.isPending ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        ) : null}

        {step === "success" ? (
          <div className="space-y-5 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-[#dcfce7] text-[#047857]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-auth-panel-foreground">
                Password reset complete
              </h3>
              <p className="mt-2 text-base text-auth-text-muted">
                You can now sign in with your new password.
              </p>
            </div>
            <Link
              className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#513cff] px-4 text-base font-semibold text-white transition hover:bg-[#432fe0]"
              href="/login"
            >
              Return to sign in
            </Link>
          </div>
        ) : null}

        {formError ? (
          <p className="mt-5 text-sm font-medium text-red-600" role="alert">
            {formError}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function isStepActive(currentStep: ResetStep, targetStep: string) {
  const stepOrder: ResetStep[] = ["email", "otp", "password", "success"];
  const targetIndex = stepOrder.indexOf(targetStep as ResetStep);

  return stepOrder.indexOf(currentStep) >= targetIndex;
}

function formatRoleLabel(role: AuthRole) {
  if (role === "ADMINISTRATOR") {
    return "Administrator";
  }

  return role;
}

function getForgotPasswordErrorMessage(error: unknown) {
  if (isAxiosError(error)) {
    const message = error.response?.data?.message;

    if (typeof message === "string") {
      return message;
    }
  }

  return "Unable to complete this action. Please try again.";
}
