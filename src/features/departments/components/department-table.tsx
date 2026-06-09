"use client";

import { isAxiosError } from "axios";
import { Edit3, Trash2 } from "lucide-react";
import { useState } from "react";

import { useDeleteDepartment } from "../hooks/use-delete-department";
import type { Department, PaginationMeta } from "../types/department";

type DepartmentTableProps = {
  departments: Department[];
  isError: boolean;
  isLoading: boolean;
  meta?: PaginationMeta;
  onEdit: (department: Department) => void;
  onPageChange: (page: number) => void;
};

export function DepartmentTable({
  departments,
  isError,
  isLoading,
  meta,
  onEdit,
  onPageChange,
}: DepartmentTableProps) {
  const deleteDepartment = useDeleteDepartment();
  const [deleteError, setDeleteError] = useState("");

  async function handleDelete(department: Department) {
    setDeleteError("");

    try {
      await deleteDepartment.mutateAsync(department.id);
    } catch (error) {
      setDeleteError(getDepartmentDeleteErrorMessage(error));
    }
  }

  return (
    <section className="rounded-lg border border-[#d8e0ea] bg-white">
      <div className="border-b border-[#e4eaf0] px-5 py-4">
        <h2 className="text-lg font-bold">Existing Departments</h2>
        <p className="text-sm text-[#667085]">
          Departments available for HOD and accreditation workflows.
        </p>
      </div>

      {deleteError ? (
        <div className="px-5 pt-5">
          <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            {deleteError}
          </div>
        </div>
      ) : null}

      {isLoading ? (
        <div className="space-y-3 p-5">
          {[1, 2, 3].map((item) => (
            <div
              className="h-14 animate-pulse rounded-md bg-[#eef3f7]"
              key={item}
            />
          ))}
        </div>
      ) : null}

      {isError ? (
        <div className="p-5">
          <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            Unable to load departments. Please refresh or sign in again.
          </div>
        </div>
      ) : null}

      {!isLoading && !isError && departments.length === 0 ? (
        <div className="p-5">
          <div className="rounded-md border border-[#e4eaf0] bg-[#f8fafc] p-6 text-center">
            <p className="font-semibold">No departments found.</p>
            <p className="mt-2 text-sm text-[#667085]">
              Add a department to begin assigning HODs and programs.
            </p>
          </div>
        </div>
      ) : null}

      {!isLoading && !isError && departments.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead className="bg-[#f8fafc] text-xs uppercase text-[#667085]">
                <tr>
                  <th className="px-5 py-3 font-bold">Name</th>
                  <th className="px-5 py-3 font-bold">Programs</th>
                  <th className="px-5 py-3 font-bold">Faculty</th>
                  <th className="px-5 py-3 font-bold">Events</th>
                  <th className="px-5 py-3 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4eaf0]">
                {departments.map((department) => {
                  const isInUse =
                    department._count.programs > 0 ||
                    department._count.faculties > 0 ||
                    department._count.events > 0;

                  return (
                    <tr className="align-top" key={department.id}>
                      <td className="px-5 py-4 font-semibold text-[#172033]">
                        {department.name}
                      </td>
                      <td className="px-5 py-4 text-[#465366]">
                        {department._count.programs}
                      </td>
                      <td className="px-5 py-4 text-[#465366]">
                        {department._count.faculties}
                      </td>
                      <td className="px-5 py-4 text-[#465366]">
                        {department._count.events}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <button
                            aria-label={`Edit ${department.name}`}
                            className="flex h-10 w-10 items-center justify-center rounded-md border border-[#d8e0ea] bg-white text-[#344054] transition hover:bg-[#f8fafc]"
                            onClick={() => onEdit(department)}
                            type="button"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            aria-label={`Delete ${department.name}`}
                            className="flex h-10 w-10 items-center justify-center rounded-md border border-red-200 bg-white text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                            disabled={deleteDepartment.isPending || isInUse}
                            onClick={() => handleDelete(department)}
                            title={
                              isInUse
                                ? "Clear active programs, faculty, and events before deleting."
                                : "Delete department"
                            }
                            type="button"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {meta ? (
            <div className="flex flex-col gap-3 border-t border-[#e4eaf0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#667085]">
                Showing page {meta.page} of {Math.max(meta.totalPages, 1)}.
              </p>
              <div className="flex gap-2">
                <button
                  className="h-10 rounded-md border border-[#d8e0ea] bg-white px-3 text-sm font-semibold text-[#344054] disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={meta.page <= 1}
                  onClick={() => onPageChange(meta.page - 1)}
                  type="button"
                >
                  Previous
                </button>
                <button
                  className="h-10 rounded-md border border-[#d8e0ea] bg-white px-3 text-sm font-semibold text-[#344054] disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={meta.page >= meta.totalPages}
                  onClick={() => onPageChange(meta.page + 1)}
                  type="button"
                >
                  Next
                </button>
              </div>
            </div>
          ) : null}
        </>
      ) : null}
    </section>
  );
}

function getDepartmentDeleteErrorMessage(error: unknown) {
  if (isAxiosError(error)) {
    const message = error.response?.data?.message;

    if (typeof message === "string") {
      return message;
    }
  }

  return "Unable to delete this department. Please try again.";
}
