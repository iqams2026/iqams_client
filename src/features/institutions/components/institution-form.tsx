"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { CheckCircle2, Mail, Plus } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { useCreateInstitution } from "../hooks/use-create-institution";
import { useSendIqacOtp } from "../hooks/use-send-iqac-otp";
import { useVerifyIqacOtp } from "../hooks/use-verify-iqac-otp";
import {
  createInstitutionFormSchema,
  type CreateInstitutionFormData,
} from "../schemas/create-institution.schema";
import {
  institutionTypeOptions,
  ownershipTypeOptions,
} from "../types/institution";
import { formatEnumLabel } from "../utils/format-enum-label";

export function InstitutionForm() {
  const createInstitution = useCreateInstitution();
  const sendIqacOtp = useSendIqacOtp();
  const verifyIqacOtp = useVerifyIqacOtp();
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
  } = useForm<CreateInstitutionFormData>({
    defaultValues: {
      establishmentYear: new Date().getFullYear(),
      institutionType: "UNIVERSITY",
      iqacConfirmPassword: "",
      iqacEmail: "",
      iqacName: "",
      iqacOtpVerificationId: "",
      iqacPassword: "",
      name: "",
      ownershipType: "STATE_GOVERNMENT",
    },
    resolver: zodResolver(createInstitutionFormSchema),
  });
  const iqacEmail = useWatch({
    control,
    name: "iqacEmail",
  });

  async function onSubmit(values: CreateInstitutionFormData) {
    setSaveError("");

    if (values.iqacEmail !== verifiedEmail) {
      setValue("iqacOtpVerificationId", "");
      setError("iqacOtpVerificationId", {
        message: "Please verify the current IQAC email before saving.",
      });
      return;
    }

    try {
      await createInstitution.mutateAsync(values);
    } catch (error) {
      setSaveError(getInstitutionErrorMessage(error));
      return;
    }

    reset({
      establishmentYear: new Date().getFullYear(),
      institutionType: "UNIVERSITY",
      iqacConfirmPassword: "",
      iqacEmail: "",
      iqacName: "",
      iqacOtpVerificationId: "",
      iqacPassword: "",
      name: "",
      ownershipType: "STATE_GOVERNMENT",
    });
    setOtp("");
    setVerifiedEmail("");
  }

  async function handleSendOtp() {
    setOtpError("");
    const isEmailValid = await trigger("iqacEmail");

    if (!isEmailValid) {
      return;
    }

    setOtp("");
    setVerifiedEmail("");
    setValue("iqacOtpVerificationId", "");

    try {
      await sendIqacOtp.mutateAsync(getValues("iqacEmail"));
    } catch (error) {
      setOtpError(getInstitutionErrorMessage(error));
    }
  }

  async function handleVerifyOtp() {
    setOtpError("");
    const isEmailValid = await trigger("iqacEmail");

    if (!isEmailValid || !otp) {
      return;
    }

    let result: { verificationId: string };

    try {
      result = await verifyIqacOtp.mutateAsync({
        email: getValues("iqacEmail"),
        otp,
      });
    } catch (error) {
      setOtpError(getInstitutionErrorMessage(error));
      return;
    }

    setValue("iqacOtpVerificationId", result.verificationId, {
      shouldValidate: true,
    });
    setVerifiedEmail(getValues("iqacEmail"));
  }

  return (
    <form
      className="rounded-lg border border-[#d8e0ea] bg-white"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="border-b border-[#e4eaf0] px-5 py-4">
        <h2 className="text-lg font-bold">Add Institution</h2>
        <p className="text-sm text-[#667085]">
          Register the core institution profile for accreditation records.
        </p>
      </div>

      <div className="grid gap-4 p-5 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Institution Name
          </span>
          <input
            className="h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/20"
            placeholder="Enter institution name"
            type="text"
            {...register("name")}
          />
          {errors.name ? (
            <span className="mt-1 block text-sm font-medium text-red-600">
              {errors.name.message}
            </span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Institution Type
          </span>
          <select
            className="h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/20"
            {...register("institutionType")}
          >
            {institutionTypeOptions.map((option) => (
              <option key={option} value={option}>
                {formatEnumLabel(option)}
              </option>
            ))}
          </select>
          {errors.institutionType ? (
            <span className="mt-1 block text-sm font-medium text-red-600">
              {errors.institutionType.message}
            </span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Ownership Type
          </span>
          <select
            className="h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/20"
            {...register("ownershipType")}
          >
            {ownershipTypeOptions.map((option) => (
              <option key={option} value={option}>
                {formatEnumLabel(option)}
              </option>
            ))}
          </select>
          {errors.ownershipType ? (
            <span className="mt-1 block text-sm font-medium text-red-600">
              {errors.ownershipType.message}
            </span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Establishment Year
          </span>
          <input
            className="h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/20"
            type="number"
            {...register("establishmentYear", { valueAsNumber: true })}
          />
          {errors.establishmentYear ? (
            <span className="mt-1 block text-sm font-medium text-red-600">
              {errors.establishmentYear.message}
            </span>
          ) : null}
        </label>

        <div className="border-t border-[#e4eaf0] pt-5 md:col-span-2">
          <h3 className="text-base font-bold text-[#172033]">
            IQAC Login Credentials
          </h3>
          <p className="mt-1 text-sm text-[#667085]">
            Verify the IQAC email with OTP before saving the institution.
          </p>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            IQAC Name
          </span>
          <input
            className="h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/20"
            placeholder="Enter IQAC user name"
            type="text"
            {...register("iqacName")}
          />
          {errors.iqacName ? (
            <span className="mt-1 block text-sm font-medium text-red-600">
              {errors.iqacName.message}
            </span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            IQAC Username / Email
          </span>
          <input
            className="h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/20"
            placeholder="iqac@institution.edu"
            type="email"
            {...register("iqacEmail")}
          />
          {errors.iqacEmail ? (
            <span className="mt-1 block text-sm font-medium text-red-600">
              {errors.iqacEmail.message}
            </span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Password
          </span>
          <input
            autoComplete="new-password"
            className="h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/20"
            type="password"
            {...register("iqacPassword")}
          />
          {errors.iqacPassword ? (
            <span className="mt-1 block text-sm font-medium text-red-600">
              {errors.iqacPassword.message}
            </span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Confirm Password
          </span>
          <input
            autoComplete="new-password"
            className="h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/20"
            type="password"
            {...register("iqacConfirmPassword")}
          />
          {errors.iqacConfirmPassword ? (
            <span className="mt-1 block text-sm font-medium text-red-600">
              {errors.iqacConfirmPassword.message}
            </span>
          ) : null}
        </label>

        <div className="space-y-3 md:col-span-2">
          <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#344054]">
                Email OTP
              </span>
              <input
                className="h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/20"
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
              disabled={sendIqacOtp.isPending}
              onClick={handleSendOtp}
              type="button"
            >
              <Mail className="h-4 w-4" />
              {sendIqacOtp.isPending ? "Sending..." : "Send OTP"}
            </button>

            <button
              className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#1d4ed8] bg-[#eff6ff] px-4 text-sm font-semibold text-[#1d4ed8] transition hover:bg-[#dbeafe] disabled:cursor-not-allowed disabled:opacity-70"
              disabled={verifyIqacOtp.isPending || otp.length !== 6}
              onClick={handleVerifyOtp}
              type="button"
            >
              <CheckCircle2 className="h-4 w-4" />
              {verifyIqacOtp.isPending ? "Verifying..." : "Verify OTP"}
            </button>
          </div>

          <input type="hidden" {...register("iqacOtpVerificationId")} />

          {sendIqacOtp.data ? (
            <p className="text-sm font-medium text-[#047857]">
              OTP sent to {getValues("iqacEmail")}.
            </p>
          ) : null}

          {verifiedEmail && iqacEmail === verifiedEmail ? (
            <p className="text-sm font-medium text-[#047857]">
              IQAC email verified for {verifiedEmail}.
            </p>
          ) : null}

          {errors.iqacOtpVerificationId ? (
            <p className="text-sm font-medium text-red-600">
              {errors.iqacOtpVerificationId.message}
            </p>
          ) : null}

          {otpError ? (
            <p className="text-sm font-medium text-red-600" role="alert">
              {otpError}
            </p>
          ) : null}
        </div>
      </div>

      {saveError ? (
        <p className="px-5 pb-2 text-sm font-medium text-red-600" role="alert">
          {saveError}
        </p>
      ) : null}

      <div className="flex justify-end border-t border-[#e4eaf0] px-5 py-4">
        <button
          className="inline-flex h-11 items-center gap-2 rounded-md bg-[#1d4ed8] px-4 text-sm font-semibold text-white transition hover:bg-[#1e40af] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={createInstitution.isPending}
          type="submit"
        >
          <Plus className="h-4 w-4" />
          {createInstitution.isPending ? "Saving..." : "Add Institution"}
        </button>
      </div>
    </form>
  );
}

function getInstitutionErrorMessage(error: unknown) {
  if (isAxiosError(error)) {
    if (error.response?.status === 401) {
      return "Your admin session does not have a valid API token. Sign out, sign in again, and retry.";
    }

    if (error.response?.status === 403) {
      return "Only administrators can perform this action.";
    }

    const message = error.response?.data?.message;

    if (typeof message === "string") {
      return message;
    }
  }

  return "Unable to complete this action. Please try again.";
}
