"use client";

import type { Faculty, PaginationMeta } from "../types/faculty";

type FacultyTableProps = {
  faculty: Faculty[];
  isError: boolean;
  isLoading: boolean;
  meta?: PaginationMeta;
  onPageChange: (page: number) => void;
};

export function FacultyTable({
  faculty,
  isError,
  isLoading,
  meta,
  onPageChange,
}: FacultyTableProps) {
  return (
    <section className="rounded-lg border border-[#d8e0ea] bg-white">
      <div className="border-b border-[#e4eaf0] px-5 py-4">
        <h2 className="text-lg font-bold">Department Faculty</h2>
        <p className="text-sm text-[#667085]">
          Faculty accounts managed by the signed-in HOD.
        </p>
      </div>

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
            Unable to load faculty. Please refresh or sign in again.
          </div>
        </div>
      ) : null}

      {!isLoading && !isError && faculty.length === 0 ? (
        <div className="p-5">
          <div className="rounded-md border border-[#e4eaf0] bg-[#f8fafc] p-6 text-center">
            <p className="font-semibold">No faculty found.</p>
            <p className="mt-2 text-sm text-[#667085]">
              Add faculty members to start assigning academic work.
            </p>
          </div>
        </div>
      ) : null}

      {!isLoading && !isError && faculty.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead className="bg-[#f8fafc] text-xs uppercase text-[#667085]">
                <tr>
                  <th className="px-5 py-3 font-bold">Name</th>
                  <th className="px-5 py-3 font-bold">Designation</th>
                  <th className="px-5 py-3 font-bold">Employee Code</th>
                  <th className="px-5 py-3 font-bold">Contact</th>
                  <th className="px-5 py-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4eaf0]">
                {faculty.map((member) => (
                  <tr className="align-top" key={member.id}>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#172033]">
                        {member.fullName}
                      </p>
                      <p className="mt-1 text-[#667085]">
                        {member.department.name}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-[#465366]">
                      {formatDesignation(member.designation)}
                    </td>
                    <td className="px-5 py-4 text-[#465366]">
                      {member.employeeCode}
                    </td>
                    <td className="px-5 py-4 text-[#465366]">
                      <p>{member.email}</p>
                      <p className="mt-1">{member.phone}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-md border border-[#bbf7d0] bg-[#f0fdf4] px-2 py-1 text-xs font-bold text-[#047857]">
                        {member.user?.isActive ?? false ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))}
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

function formatDesignation(value: string) {
  return value
    .split("_")
    .map((item) => item.charAt(0) + item.slice(1).toLowerCase())
    .join(" ");
}
