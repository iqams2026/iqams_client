"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { CheckCircle2, Mail, Plus } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { PasswordInput } from "@/components/shared/password-input";

import { useCreateFaculty } from "../hooks/use-create-faculty";
import { useSendFacultyOtp } from "../hooks/use-send-faculty-otp";
import { useVerifyFacultyOtp } from "../hooks/use-verify-faculty-otp";
import {
  createFacultyFormSchema,
  facultyDesignationOptions,
  type CreateFacultyFormData,
} from "../schemas/faculty.schema";

export function FacultyForm() {
  const createFaculty = useCreateFaculty();
  const sendFacultyOtp = useSendFacultyOtp();
  const verifyFacultyOtp = useVerifyFacultyOtp();
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [verifiedEmail, setVerifiedEmail] = useState("");
  const {
    control,
    formState: { errors },
    getValues,
    handleSubmit,
    register,
    reset,
    setError,
    setValue,
    trigger,
  } = useForm<CreateFacultyFormData>({
    defaultValues: {
      address: "",
      confirmPassword: "",
      designation: "ASSISTANT_PROFESSOR",
      email: "",
      employeeCode: "",
      facultyOtpVerificationId: "",
      fullName: "",
      password: "",
      phone: "",
    },
    resolver: zodResolver(createFacultyFormSchema),
  });
  const facultyEmail = useWatch({
    control,
    name: "email",
  });

  async function onSubmit(values: CreateFacultyFormData) {
    setSaveError("");

    if (values.email !== verifiedEmail) {
      setValue("facultyOtpVerificationId", "");
      setError("facultyOtpVerificationId", {
        message: "Please verify the current faculty email before saving.",
      });
      return;
    }

    try {
      await createFaculty.mutateAsync(values);
    } catch (error) {
      setSaveError(getFacultyErrorMessage(error));
      return;
    }

    reset();
    setOtp("");
    setVerifiedEmail("");
  }

  async function handleSendOtp() {
    setOtpError("");
    const isEmailValid = await trigger("email");

    if (!isEmailValid) {
      return;
    }

    setOtp("");
    setVerifiedEmail("");
    setValue("facultyOtpVerificationId", "");

    try {
      await sendFacultyOtp.mutateAsync(getValues("email"));
    } catch (error) {
      setOtpError(getFacultyErrorMessage(error));
    }
  }

  async function handleVerifyOtp() {
    setOtpError("");
    const isEmailValid = await trigger("email");

    if (!isEmailValid || !otp) {
      return;
    }

    let result: { verificationId: string };

    try {
      result = await verifyFacultyOtp.mutateAsync({
        email: getValues("email"),
        otp,
      });
    } catch (error) {
      setOtpError(getFacultyErrorMessage(error));
      return;
    }

    setValue("facultyOtpVerificationId", result.verificationId, {
      shouldValidate: true,
    });
    setVerifiedEmail(getValues("email"));
  }

  return (
    <form
      className="rounded-lg border border-[#d8e0ea] bg-white"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="border-b border-[#e4eaf0] px-5 py-4">
        <h2 className="text-lg font-bold">Add Faculty</h2>
        <p className="text-sm text-[#667085]">
          Create a faculty profile and login account for your department.
        </p>
      </div>

      <div className="grid gap-4 p-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Full Name
          </span>
          <input className={inputClassName} type="text" {...register("fullName")} />
          {errors.fullName ? <FieldError message={errors.fullName.message} /> : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Designation
          </span>
          <select className={inputClassName} {...register("designation")}>
            {facultyDesignationOptions.map((option) => (
              <option key={option} value={option}>
                {formatDesignation(option)}
              </option>
            ))}
          </select>
          {errors.designation ? (
            <FieldError message={errors.designation.message} />
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Employee Code
          </span>
          <input
            className={inputClassName}
            type="text"
            {...register("employeeCode")}
          />
          {errors.employeeCode ? (
            <FieldError message={errors.employeeCode.message} />
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Email
          </span>
          <input className={inputClassName} type="email" {...register("email")} />
          {errors.email ? <FieldError message={errors.email.message} /> : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Phone
          </span>
          <input className={inputClassName} type="tel" {...register("phone")} />
          {errors.phone ? <FieldError message={errors.phone.message} /> : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Address
          </span>
          <input className={inputClassName} type="text" {...register("address")} />
          {errors.address ? <FieldError message={errors.address.message} /> : null}
        </label>

        <div className="space-y-3 md:col-span-2">
          <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#344054]">
                Email OTP
              </span>
              <input
                className={inputClassName}
                inputMode="numeric"
                maxLength={6}
                onChange={(event) => setOtp(event.target.value)}
                placeholder="Enter 6-digit OTP"
                type="text"
                value={otp}
              />
            </label>

            <button
              className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#d8e0ea] bg-white px-4 text-sm font-semibold text-[#344054] transition hover:bg-[#f8fafc] disabled:cursor-not-allowed disabled:opacity-70"
              disabled={sendFacultyOtp.isPending}
              onClick={handleSendOtp}
              type="button"
            >
              <Mail className="h-4 w-4" />
              {sendFacultyOtp.isPending ? "Sending..." : "Send OTP"}
            </button>

            <button
              className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#7c2d12] bg-[#fff7ed] px-4 text-sm font-semibold text-[#7c2d12] transition hover:bg-[#ffedd5] disabled:cursor-not-allowed disabled:opacity-70"
              disabled={verifyFacultyOtp.isPending || otp.length !== 6}
              onClick={handleVerifyOtp}
              type="button"
            >
              <CheckCircle2 className="h-4 w-4" />
              {verifyFacultyOtp.isPending ? "Verifying..." : "Verify OTP"}
            </button>
          </div>

          <input type="hidden" {...register("facultyOtpVerificationId")} />

          {sendFacultyOtp.data ? (
            <p className="text-sm font-medium text-[#047857]">
              OTP sent to {getValues("email")}.
            </p>
          ) : null}

          {verifiedEmail && facultyEmail === verifiedEmail ? (
            <p className="text-sm font-medium text-[#047857]">
              Faculty email verified for {verifiedEmail}.
            </p>
          ) : null}

          {errors.facultyOtpVerificationId ? (
            <p className="text-sm font-medium text-red-600">
              {errors.facultyOtpVerificationId.message}
            </p>
          ) : null}

          {otpError ? (
            <p className="text-sm font-medium text-red-600" role="alert">
              {otpError}
            </p>
          ) : null}
        </div>

        <PasswordInput
          autoComplete="new-password"
          className={inputClassName}
          error={errors.password?.message}
          label="Password"
          {...register("password")}
        />

        <PasswordInput
          autoComplete="new-password"
          className={inputClassName}
          error={errors.confirmPassword?.message}
          label="Confirm Password"
          {...register("confirmPassword")}
        />
      </div>

      {saveError ? (
        <p className="px-5 pb-2 text-sm font-medium text-red-600" role="alert">
          {saveError}
        </p>
      ) : null}

      <div className="flex justify-end border-t border-[#e4eaf0] px-5 py-4">
        <button
          className="inline-flex h-11 items-center gap-2 rounded-md bg-[#7c2d12] px-4 text-sm font-semibold text-white transition hover:bg-[#9a3412] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={createFaculty.isPending}
          type="submit"
        >
          <Plus className="h-4 w-4" />
          {createFaculty.isPending ? "Saving..." : "Add Faculty"}
        </button>
      </div>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  return (
    <span className="mt-1 block text-sm font-medium text-red-600">
      {message}
    </span>
  );
}

function formatDesignation(value: string) {
  return value
    .split("_")
    .map((item) => item.charAt(0) + item.slice(1).toLowerCase())
    .join(" ");
}

function getFacultyErrorMessage(error: unknown) {
  if (isAxiosError(error)) {
    if (error.response?.status === 401) {
      return "Your HOD session does not have a valid API token. Sign out, sign in again, and retry.";
    }

    if (error.response?.status === 403) {
      return "Only department-scoped HOD accounts can manage faculty.";
    }

    const message = error.response?.data?.message;

    if (typeof message === "string") {
      return message;
    }
  }

  return "Unable to add this faculty member. Please try again.";
}

const inputClassName =
  "h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#7c2d12] focus:ring-2 focus:ring-[#7c2d12]/20 disabled:cursor-not-allowed disabled:bg-[#f8fafc]";
