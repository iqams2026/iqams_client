"use client";

import { isAxiosError } from "axios";
import { CalendarDays, Check, ChevronDown, Loader2, RotateCcw } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

import { useAcademicYears } from "../hooks/use-academic-years";
import { useSetCurrentAcademicYear } from "../hooks/use-set-current-academic-year";

export function AcademicYearPage() {
  const academicYearsQuery = useAcademicYears();
  const setCurrentAcademicYear = useSetCurrentAcademicYear();
  const [draftAcademicYear, setDraftAcademicYear] = useState<string | null>(
    null,
  );
  const [saveError, setSaveError] = useState("");

  const rows = useMemo(
    () =>
      [...(academicYearsQuery.data ?? [])].sort(
        (first, second) =>
          getAcademicYearOrder(first.currentYear) -
          getAcademicYearOrder(second.currentYear),
      ),
    [academicYearsQuery.data],
  );
  const cay = rows.find((row) => row.currentYear === "CAY");
  const currentAcademicYear = draftAcademicYear ?? cay?.currentAcademicYear ?? "";
  const academicYearOptions = useMemo(() => buildAcademicYearOptions(), []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveError("");

    try {
      await setCurrentAcademicYear.mutateAsync({
        currentAcademicYear,
      });
      setDraftAcademicYear(null);
    } catch (error) {
      setSaveError(getAcademicYearErrorMessage(error));
    }
  }

  const isSaving = setCurrentAcademicYear.isPending;

  return (
    <div className="px-5 py-6 sm:px-8">
      <div className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
        <form
          className="rounded-lg border border-[#d8e0ea] bg-white"
          onSubmit={onSubmit}
        >
          <div className="border-b border-[#e4eaf0] px-5 py-4">
            <h2 className="text-lg font-bold">Set Academic Year</h2>
            <p className="text-sm text-[#667085]">
              Select the current academic year for IQAC records.
            </p>
          </div>

          <div className="grid gap-4 p-5">
            <div className="rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] p-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#047857] text-white">
                  <CalendarDays className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase text-[#047857]">
                    CAY
                  </p>
                  <p className="text-xl font-bold text-[#172033]">
                    {cay?.currentAcademicYear ?? "Not selected"}
                  </p>
                </div>
              </div>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#344054]">
                Current Academic Year
              </span>
              <span className="relative block">
                <select
                  className="h-11 w-full appearance-none rounded-md border border-[#d8e0ea] bg-white px-3 pr-10 text-sm font-semibold text-[#172033] outline-none transition focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/20"
                  onChange={(event) =>
                    setDraftAcademicYear(event.target.value)
                  }
                  value={currentAcademicYear}
                >
                  <option value="">Select academic year</option>
                  {academicYearOptions.map((academicYear) => (
                    <option key={academicYear} value={academicYear}>
                      {academicYear}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]" />
              </span>
            </label>

            {saveError ? (
              <p className="text-sm font-medium text-red-600" role="alert">
                {saveError}
              </p>
            ) : null}
          </div>

          <div className="flex justify-end border-t border-[#e4eaf0] px-5 py-4">
            <button
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#047857] px-4 text-sm font-semibold text-white transition hover:bg-[#065f46] disabled:cursor-not-allowed disabled:opacity-70"
              disabled={isSaving || !currentAcademicYear.trim()}
              type="submit"
            >
              {isSaving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Check className="h-4 w-4" />
              )}
              {isSaving ? "Saving..." : "Save Academic Year"}
            </button>
          </div>
        </form>

        <section className="rounded-lg border border-[#d8e0ea] bg-white">
          <div className="flex flex-col gap-3 border-b border-[#e4eaf0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold">Academic Year Records</h2>
              <p className="text-sm text-[#667085]">
                Current year and previous nine years for the institution.
              </p>
            </div>
            <span className="inline-flex h-9 items-center justify-center rounded-md border border-[#d8e0ea] px-3 text-sm font-bold text-[#344054]">
              {rows.length} years
            </span>
          </div>

          {academicYearsQuery.isLoading ? (
            <div className="flex min-h-72 items-center justify-center gap-2 text-sm font-semibold text-[#667085]">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading academic years...
            </div>
          ) : academicYearsQuery.isError ? (
            <div className="flex min-h-72 flex-col items-center justify-center gap-3 text-center">
              <RotateCcw className="h-8 w-8 text-[#667085]" />
              <div>
                <p className="font-bold">Unable to load academic years.</p>
                <p className="text-sm text-[#667085]">
                  Please refresh or sign in again.
                </p>
              </div>
            </div>
          ) : rows.length === 0 ? (
            <div className="flex min-h-72 items-center justify-center text-center">
              <div>
                <p className="font-bold">No academic year selected.</p>
                <p className="text-sm text-[#667085]">
                  Save a current academic year to create CAY history.
                </p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#e4eaf0] text-sm">
                <thead className="bg-[#f8fafc] text-left text-xs font-bold uppercase text-[#526176]">
                  <tr>
                    <th className="px-5 py-4">Current Year</th>
                    <th className="px-5 py-4">Current Academic Year</th>
                    <th className="px-5 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eef2f6]">
                  {rows.map((row) => {
                    const isCurrent = row.currentYear === "CAY";

                    return (
                      <tr
                        className={isCurrent ? "bg-[#f0fdf4]" : "bg-white"}
                        key={row.id}
                      >
                        <td className="px-5 py-4">
                          <span
                            className={[
                              "inline-flex h-8 min-w-20 items-center justify-center rounded-md px-3 text-sm font-bold",
                              isCurrent
                                ? "bg-[#047857] text-white"
                                : "bg-[#e0f2fe] text-[#075985]",
                            ].join(" ")}
                          >
                            {row.currentYear}
                          </span>
                        </td>
                        <td className="px-5 py-4 font-bold text-[#172033]">
                          {row.currentAcademicYear}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={[
                              "inline-flex rounded-md border px-2 py-1 text-xs font-bold",
                              isCurrent
                                ? "border-[#86efac] bg-[#dcfce7] text-[#166534]"
                                : "border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]",
                            ].join(" ")}
                          >
                            {isCurrent ? "Selected" : "Previous"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function getAcademicYearOrder(symbol: string) {
  if (symbol === "CAY") {
    return 0;
  }

  return Number(symbol.replace("CAYm", ""));
}

function buildAcademicYearOptions() {
  const currentCalendarYear = new Date().getFullYear();
  const startYear = currentCalendarYear + 1;

  return Array.from({ length: 20 }, (_, index) => {
    const yearStart = startYear - index;
    const yearEnd = String((yearStart + 1) % 100).padStart(2, "0");

    return `${yearStart}-${yearEnd}`;
  });
}

function getAcademicYearErrorMessage(error: unknown) {
  if (isAxiosError(error)) {
    if (error.response?.status === 401) {
      return "Your IQAC session does not have a valid API token. Sign out, sign in again, and retry.";
    }

    if (error.response?.status === 403) {
      return "Only institution-scoped IQAC accounts can manage academic years.";
    }

    const message = error.response?.data?.message;

    if (typeof message === "string") {
      return message;
    }
  }

  return "Unable to save the academic year. Please try again.";
}
