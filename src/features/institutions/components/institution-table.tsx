"use client";

import type {
  Institution,
  PaginationMeta,
} from "../types/institution";
import { formatEnumLabel } from "../utils/format-enum-label";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

type InstitutionTableProps = {
  institutions: Institution[];
  isError: boolean;
  isLoading: boolean;
  meta?: PaginationMeta;
  onPageChange: (page: number) => void;
};

export function InstitutionTable({
  institutions,
  isError,
  isLoading,
  meta,
  onPageChange,
}: InstitutionTableProps) {
  return (
    <section className="rounded-lg border border-[#d8e0ea] bg-white">
      <div className="border-b border-[#e4eaf0] px-5 py-4">
        <h2 className="text-lg font-bold">Existing Institutions</h2>
        <p className="text-sm text-[#667085]">
          Institutions currently available in IQAMS.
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
            Unable to load institutions. Please refresh or sign in again.
          </div>
        </div>
      ) : null}

      {!isLoading && !isError && institutions.length === 0 ? (
        <div className="p-5">
          <div className="rounded-md border border-[#e4eaf0] bg-[#f8fafc] p-6 text-center">
            <p className="font-semibold">No institutions found.</p>
            <p className="mt-2 text-sm text-[#667085]">
              Add an institution to start managing accreditation records.
            </p>
          </div>
        </div>
      ) : null}

      {!isLoading && !isError && institutions.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead className="bg-[#f8fafc] text-xs uppercase text-[#667085]">
                <tr>
                  <th className="px-5 py-3 font-bold">Name</th>
                  <th className="px-5 py-3 font-bold">Institution Type</th>
                  <th className="px-5 py-3 font-bold">Ownership</th>
                  <th className="px-5 py-3 font-bold">Year</th>
                  <th className="px-5 py-3 font-bold">HOI</th>
                  <th className="px-5 py-3 font-bold">NBA Coordinator</th>
                  <th className="px-5 py-3 font-bold">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4eaf0]">
                {institutions.map((institution) => (
                  <tr className="align-top" key={institution.id}>
                    <td className="px-5 py-4 font-semibold text-[#172033]">
                      {institution.name}
                    </td>
                    <td className="px-5 py-4 text-[#465366]">
                      {formatEnumLabel(institution.institutionType)}
                    </td>
                    <td className="px-5 py-4 text-[#465366]">
                      {formatEnumLabel(institution.ownershipType)}
                    </td>
                    <td className="px-5 py-4 text-[#465366]">
                      {institution.establishmentYear}
                    </td>
                    <td className="px-5 py-4 text-[#465366]">
                      {institution.hoi?.fullName ?? "Unassigned"}
                    </td>
                    <td className="px-5 py-4 text-[#465366]">
                      {institution.nbaCoordinator?.fullName ?? "Unassigned"}
                    </td>
                    <td className="px-5 py-4 text-[#465366]">
                      {formatDate(institution.createdAt)}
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
