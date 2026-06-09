"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { Check, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { Path } from "react-hook-form";

import { useCreateHod } from "../hooks/use-create-hod";
import { useHodDepartments } from "../hooks/use-hod-departments";
import { useUpdateHod } from "../hooks/use-update-hod";
import {
  createHodFormSchema,
  type CreateHodFormData,
  updateHodFormSchema,
  type UpdateHodFormData,
} from "../schemas/hod.schema";
import type { Hod } from "../types/hod";

type HodFormProps = {
  editingHod: Hod | null;
  onCancelEdit: () => void;
};

export function HodForm({ editingHod, onCancelEdit }: HodFormProps) {
  if (editingHod) {
    return (
      <EditHodForm editingHod={editingHod} onCancelEdit={onCancelEdit} />
    );
  }

  return <CreateHodForm />;
}

function CreateHodForm() {
  const createHod = useCreateHod();
  const departmentsQuery = useHodDepartments();
  const [saveError, setSaveError] = useState("");
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<CreateHodFormData>({
    defaultValues: {
      address: "",
      confirmPassword: "",
      departmentId: "",
      email: "",
      employeeCode: "",
      fullName: "",
      password: "",
      phone: "",
    },
    resolver: zodResolver(createHodFormSchema),
  });

  async function onSubmit(values: CreateHodFormData) {
    setSaveError("");

    try {
      await createHod.mutateAsync(values);
    } catch (error) {
      setSaveError(getHodErrorMessage(error));
      return;
    }

    reset();
  }

  return (
    <form
      className="rounded-lg border border-[#d8e0ea] bg-white"
      onSubmit={handleSubmit(onSubmit)}
    >
      <FormHeader
        description="Create a department HOD profile and login account."
        title="Add HOD"
      />

      <div className="grid gap-4 p-5 md:grid-cols-2">
        <HodFields
          departments={departmentsQuery.data ?? []}
          departmentsError={departmentsQuery.isError}
          departmentsLoading={departmentsQuery.isLoading}
          errors={errors}
          register={register}
        />

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Password
          </span>
          <input
            autoComplete="new-password"
            className={inputClassName}
            type="password"
            {...register("password")}
          />
          {errors.password ? <FieldError message={errors.password.message} /> : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Confirm Password
          </span>
          <input
            autoComplete="new-password"
            className={inputClassName}
            type="password"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword ? (
            <FieldError message={errors.confirmPassword.message} />
          ) : null}
        </label>
      </div>

      {saveError ? <SaveError message={saveError} /> : null}

      <div className="flex justify-end border-t border-[#e4eaf0] px-5 py-4">
        <button
          className="inline-flex h-11 items-center gap-2 rounded-md bg-[#047857] px-4 text-sm font-semibold text-white transition hover:bg-[#065f46] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={createHod.isPending || departmentsQuery.isLoading}
          type="submit"
        >
          <Plus className="h-4 w-4" />
          {createHod.isPending ? "Saving..." : "Add HOD"}
        </button>
      </div>
    </form>
  );
}

function EditHodForm({
  editingHod,
  onCancelEdit,
}: {
  editingHod: Hod;
  onCancelEdit: () => void;
}) {
  const updateHod = useUpdateHod();
  const departmentsQuery = useHodDepartments();
  const [saveError, setSaveError] = useState("");
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<UpdateHodFormData>({
    defaultValues: getEditDefaults(editingHod),
    resolver: zodResolver(updateHodFormSchema),
  });

  useEffect(() => {
    reset(getEditDefaults(editingHod));
  }, [editingHod, reset]);

  async function onSubmit(values: UpdateHodFormData) {
    setSaveError("");

    try {
      await updateHod.mutateAsync({
        id: editingHod.id,
        values,
      });
    } catch (error) {
      setSaveError(getHodErrorMessage(error));
      return;
    }

    onCancelEdit();
  }

  return (
    <form
      className="rounded-lg border border-[#d8e0ea] bg-white"
      onSubmit={handleSubmit(onSubmit)}
    >
      <FormHeader
        description="Update the HOD profile attached to this login account."
        title="Edit HOD"
      />

      <div className="grid gap-4 p-5 md:grid-cols-2">
        <HodFields
          departments={departmentsQuery.data ?? []}
          departmentsError={departmentsQuery.isError}
          departmentsLoading={departmentsQuery.isLoading}
          errors={errors}
          register={register}
        />
      </div>

      {saveError ? <SaveError message={saveError} /> : null}

      <div className="flex flex-col justify-end gap-3 border-t border-[#e4eaf0] px-5 py-4 sm:flex-row">
        <button
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#d8e0ea] bg-white px-4 text-sm font-semibold text-[#344054] transition hover:bg-[#f8fafc]"
          onClick={onCancelEdit}
          type="button"
        >
          <X className="h-4 w-4" />
          Cancel
        </button>
        <button
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#047857] px-4 text-sm font-semibold text-white transition hover:bg-[#065f46] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={updateHod.isPending || departmentsQuery.isLoading}
          type="submit"
        >
          <Check className="h-4 w-4" />
          {updateHod.isPending ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}

function HodFields<TFormData extends CreateHodFormData | UpdateHodFormData>({
  departments,
  departmentsError,
  departmentsLoading,
  errors,
  register,
}: {
  departments: Array<{ id: string; name: string }>;
  departmentsError: boolean;
  departmentsLoading: boolean;
  errors: ReturnType<typeof useForm<TFormData>>["formState"]["errors"];
  register: ReturnType<typeof useForm<TFormData>>["register"];
}) {
  return (
    <>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-[#344054]">
          Department
        </span>
        <select
          className={inputClassName}
          disabled={departmentsLoading}
          {...register("departmentId" as Path<TFormData>)}
        >
          <option value="">
            {departmentsLoading ? "Loading departments..." : "Select department"}
          </option>
          {departments.map((department) => (
            <option key={department.id} value={department.id}>
              {department.name}
            </option>
          ))}
        </select>
        {errors.departmentId?.message ? (
          <FieldError message={String(errors.departmentId.message)} />
        ) : null}
        {departmentsError ? (
          <FieldError message="Unable to load departments for your institution." />
        ) : null}
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-[#344054]">
          Full Name
        </span>
        <input
          className={inputClassName}
          type="text"
          {...register("fullName" as Path<TFormData>)}
        />
        {errors.fullName?.message ? (
          <FieldError message={String(errors.fullName.message)} />
        ) : null}
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-[#344054]">
          Employee Code
        </span>
        <input
          className={inputClassName}
          type="text"
          {...register("employeeCode" as Path<TFormData>)}
        />
        {errors.employeeCode?.message ? (
          <FieldError message={String(errors.employeeCode.message)} />
        ) : null}
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-[#344054]">
          Email
        </span>
        <input
          className={inputClassName}
          type="email"
          {...register("email" as Path<TFormData>)}
        />
        {errors.email?.message ? (
          <FieldError message={String(errors.email.message)} />
        ) : null}
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-[#344054]">
          Phone
        </span>
        <input
          className={inputClassName}
          type="tel"
          {...register("phone" as Path<TFormData>)}
        />
        {errors.phone?.message ? (
          <FieldError message={String(errors.phone.message)} />
        ) : null}
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-[#344054]">
          Address
        </span>
        <input
          className={inputClassName}
          type="text"
          {...register("address" as Path<TFormData>)}
        />
        {errors.address?.message ? (
          <FieldError message={String(errors.address.message)} />
        ) : null}
      </label>
    </>
  );
}

function FormHeader({
  description,
  title,
}: {
  description: string;
  title: string;
}) {
  return (
    <div className="border-b border-[#e4eaf0] px-5 py-4">
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="text-sm text-[#667085]">{description}</p>
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  return (
    <span className="mt-1 block text-sm font-medium text-red-600">
      {message}
    </span>
  );
}

function SaveError({ message }: { message: string }) {
  return (
    <p className="px-5 pb-2 text-sm font-medium text-red-600" role="alert">
      {message}
    </p>
  );
}

function getEditDefaults(hod: Hod): UpdateHodFormData {
  return {
    address: hod.address ?? "",
    departmentId: hod.departmentId,
    email: hod.email,
    employeeCode: hod.employeeCode,
    fullName: hod.fullName,
    phone: hod.phone,
  };
}

function getHodErrorMessage(error: unknown) {
  if (isAxiosError(error)) {
    if (error.response?.status === 401) {
      return "Your IQAC session does not have a valid API token. Sign out, sign in again, and retry.";
    }

    if (error.response?.status === 403) {
      return "Only institution-scoped IQAC accounts can manage HODs.";
    }

    const message = error.response?.data?.message;

    if (typeof message === "string") {
      return message;
    }
  }

  return "Unable to complete this action. Please try again.";
}

const inputClassName =
  "h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/20 disabled:cursor-not-allowed disabled:bg-[#f8fafc]";
