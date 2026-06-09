"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { Check, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { useCreateDepartment } from "../hooks/use-create-department";
import { useUpdateDepartment } from "../hooks/use-update-department";
import {
  departmentFormSchema,
  type DepartmentFormData,
} from "../schemas/department.schema";
import type { Department } from "../types/department";

type DepartmentFormProps = {
  editingDepartment: Department | null;
  onCancelEdit: () => void;
};

export function DepartmentForm({
  editingDepartment,
  onCancelEdit,
}: DepartmentFormProps) {
  const createDepartment = useCreateDepartment();
  const updateDepartment = useUpdateDepartment();
  const [saveError, setSaveError] = useState("");
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<DepartmentFormData>({
    defaultValues: {
      name: editingDepartment?.name ?? "",
    },
    resolver: zodResolver(departmentFormSchema),
  });

  useEffect(() => {
    reset({
      name: editingDepartment?.name ?? "",
    });
  }, [editingDepartment, reset]);

  async function onSubmit(values: DepartmentFormData) {
    setSaveError("");

    try {
      if (editingDepartment) {
        await updateDepartment.mutateAsync({
          id: editingDepartment.id,
          values,
        });
        onCancelEdit();
      } else {
        await createDepartment.mutateAsync(values);
        reset({
          name: "",
        });
      }
    } catch (error) {
      setSaveError(getDepartmentErrorMessage(error));
    }
  }

  const isSaving = createDepartment.isPending || updateDepartment.isPending;

  return (
    <form
      className="rounded-lg border border-[#d8e0ea] bg-white"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="border-b border-[#e4eaf0] px-5 py-4">
        <h2 className="text-lg font-bold">
          {editingDepartment ? "Edit Department" : "Add Department"}
        </h2>
        <p className="text-sm text-[#667085]">
          {editingDepartment
            ? "Update the department name for your institution."
            : "Create a department under your institution."}
        </p>
      </div>

      <div className="grid gap-4 p-5">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[#344054]">
            Department Name
          </span>
          <input
            className="h-11 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/20"
            placeholder="Computer Science and Engineering"
            type="text"
            {...register("name")}
          />
          {errors.name ? (
            <span className="mt-1 block text-sm font-medium text-red-600">
              {errors.name.message}
            </span>
          ) : null}
        </label>
      </div>

      {saveError ? (
        <p className="px-5 pb-2 text-sm font-medium text-red-600" role="alert">
          {saveError}
        </p>
      ) : null}

      <div className="flex flex-col justify-end gap-3 border-t border-[#e4eaf0] px-5 py-4 sm:flex-row">
        {editingDepartment ? (
          <button
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#d8e0ea] bg-white px-4 text-sm font-semibold text-[#344054] transition hover:bg-[#f8fafc]"
            onClick={() => {
              setSaveError("");
              onCancelEdit();
            }}
            type="button"
          >
            <X className="h-4 w-4" />
            Cancel
          </button>
        ) : null}
        <button
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#047857] px-4 text-sm font-semibold text-white transition hover:bg-[#065f46] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isSaving}
          type="submit"
        >
          {editingDepartment ? (
            <Check className="h-4 w-4" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          {isSaving
            ? "Saving..."
            : editingDepartment
              ? "Save Changes"
              : "Add Department"}
        </button>
      </div>
    </form>
  );
}

function getDepartmentErrorMessage(error: unknown) {
  if (isAxiosError(error)) {
    if (error.response?.status === 401) {
      return "Your IQAC session does not have a valid API token. Sign out, sign in again, and retry.";
    }

    if (error.response?.status === 403) {
      return "Only institution-scoped IQAC accounts can manage departments.";
    }

    const message = error.response?.data?.message;

    if (typeof message === "string") {
      return message;
    }
  }

  return "Unable to complete this action. Please try again.";
}
