"use client";

import { Edit3, Power, PowerOff } from "lucide-react";

import { useUpdateHodStatus } from "../hooks/use-update-hod-status";
import type { Hod, PaginationMeta } from "../types/hod";

type HodTableProps = {
  hods: Hod[];
  isError: boolean;
  isLoading: boolean;
  meta?: PaginationMeta;
  onEdit: (hod: Hod) => void;
  onPageChange: (page: number) => void;
};

export function HodTable({
  hods,
  isError,
  isLoading,
  meta,
  onEdit,
  onPageChange,
}: HodTableProps) {
  const updateStatus = useUpdateHodStatus();

  return (
    <section className="rounded-lg border border-[#d8e0ea] bg-white">
      <div className="border-b border-[#e4eaf0] px-5 py-4">
        <h2 className="text-lg font-bold">Existing HODs</h2>
        <p className="text-sm text-[#667085]">
          Department HOD accounts managed by IQAC.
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
            Unable to load HODs. Please refresh or sign in again.
          </div>
        </div>
      ) : null}

      {!isLoading && !isError && hods.length === 0 ? (
        <div className="p-5">
          <div className="rounded-md border border-[#e4eaf0] bg-[#f8fafc] p-6 text-center">
            <p className="font-semibold">No HODs found.</p>
            <p className="mt-2 text-sm text-[#667085]">
              Add a HOD to assign department-level ownership.
            </p>
          </div>
        </div>
      ) : null}

      {!isLoading && !isError && hods.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead className="bg-[#f8fafc] text-xs uppercase text-[#667085]">
                <tr>
                  <th className="px-5 py-3 font-bold">Name</th>
                  <th className="px-5 py-3 font-bold">Department</th>
                  <th className="px-5 py-3 font-bold">Employee Code</th>
                  <th className="px-5 py-3 font-bold">Contact</th>
                  <th className="px-5 py-3 font-bold">Status</th>
                  <th className="px-5 py-3 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4eaf0]">
                {hods.map((hod) => {
                  const isActive = hod.user?.isActive ?? false;

                  return (
                    <tr className="align-top" key={hod.id}>
                      <td className="px-5 py-4 font-semibold text-[#172033]">
                        {hod.fullName}
                      </td>
                      <td className="px-5 py-4 text-[#465366]">
                        {hod.department.name}
                      </td>
                      <td className="px-5 py-4 text-[#465366]">
                        {hod.employeeCode}
                      </td>
                      <td className="px-5 py-4 text-[#465366]">
                        <p>{hod.email}</p>
                        <p className="mt-1">{hod.phone}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={[
                            "w-fit rounded-md border px-2 py-1 text-xs font-bold",
                            isActive
                              ? "border-[#bbf7d0] bg-[#f0fdf4] text-[#047857]"
                              : "border-[#fecaca] bg-[#fef2f2] text-red-700",
                          ].join(" ")}
                        >
                          {isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <button
                            aria-label={`Edit ${hod.fullName}`}
                            className="flex h-10 w-10 items-center justify-center rounded-md border border-[#d8e0ea] bg-white text-[#344054] transition hover:bg-[#f8fafc]"
                            onClick={() => onEdit(hod)}
                            type="button"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            aria-label={
                              isActive
                                ? `Deactivate ${hod.fullName}`
                                : `Activate ${hod.fullName}`
                            }
                            className="flex h-10 w-10 items-center justify-center rounded-md border border-[#d8e0ea] bg-white text-[#344054] transition hover:bg-[#f8fafc] disabled:cursor-not-allowed disabled:opacity-60"
                            disabled={updateStatus.isPending}
                            onClick={() =>
                              updateStatus.mutate({
                                id: hod.id,
                                isActive: !isActive,
                              })
                            }
                            type="button"
                          >
                            {isActive ? (
                              <PowerOff className="h-4 w-4" />
                            ) : (
                              <Power className="h-4 w-4" />
                            )}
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
