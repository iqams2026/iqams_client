"use client";

import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

import type { Course, PaginationMeta } from "../types/course";

type MyCoursesTableProps = {
  courses: Course[];
  isError: boolean;
  isLoading: boolean;
  meta?: PaginationMeta;
  onPageChange: (page: number) => void;
};

export function MyCoursesTable({
  courses,
  isError,
  isLoading,
  meta,
  onPageChange,
}: MyCoursesTableProps) {
  return (
    <section className="rounded-lg border border-[#d8e0ea] bg-white">
      <div className="flex flex-col gap-3 border-b border-[#e4eaf0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold">My Courses</h2>
          <p className="text-sm text-[#667085]">
            Courses assigned to your faculty profile by the HOD.
          </p>
        </div>
        <span className="w-fit rounded-md border border-[#d8e0ea] px-3 py-1 text-sm font-semibold text-[#465366]">
          {meta?.total ?? courses.length} courses
        </span>
      </div>

      {isLoading ? (
        <div className="flex min-h-64 items-center justify-center gap-2 text-sm font-semibold text-[#667085]">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading assigned courses
        </div>
      ) : null}

      {!isLoading && isError ? (
        <div className="min-h-64 px-5 py-10 text-center">
          <p className="font-semibold text-[#172033]">
            Unable to load assigned courses.
          </p>
          <p className="mt-2 text-sm text-[#667085]">
            Please refresh or sign in again.
          </p>
        </div>
      ) : null}

      {!isLoading && !isError && courses.length === 0 ? (
        <div className="min-h-64 px-5 py-10 text-center">
          <p className="font-semibold text-[#172033]">No courses assigned.</p>
          <p className="mt-2 text-sm text-[#667085]">
            Assigned courses will appear here after your HOD maps them to you.
          </p>
        </div>
      ) : null}

      {!isLoading && !isError && courses.length > 0 ? (
        <div className="grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <article
              className="rounded-lg border border-[#d8e0ea] bg-[#fbfdff] p-5"
              key={course.id}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase text-[#667085]">
                    Course
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-[#172033]">
                    {course.courseCode}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#465366]">
                    {course.courseTitle}
                  </p>
                </div>
                <span className="shrink-0 rounded-md border border-[#c7d2fe] bg-[#eef2ff] px-2 py-1 text-xs font-bold text-[#4338ca]">
                  Assigned
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-md border border-[#e4eaf0] bg-white p-3">
                  <p className="text-xs font-bold uppercase text-[#667085]">
                    Department
                  </p>
                  <p className="mt-1 font-semibold text-[#172033]">
                    {course.department.name}
                  </p>
                </div>
                <div className="rounded-md border border-[#e4eaf0] bg-white p-3">
                  <p className="text-xs font-bold uppercase text-[#667085]">
                    Credits
                  </p>
                  <p className="mt-1 font-semibold text-[#172033]">
                    {course.credits}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {meta && meta.totalPages > 1 ? (
        <div className="flex items-center justify-between border-t border-[#e4eaf0] px-5 py-4">
          <p className="text-sm text-[#667085]">
            Page {meta.page} of {meta.totalPages}
          </p>
          <div className="flex gap-2">
            <button
              className="flex h-9 w-9 items-center justify-center rounded-md border border-[#d8e0ea] text-[#465366] disabled:opacity-40"
              disabled={meta.page <= 1}
              onClick={() => onPageChange(meta.page - 1)}
              title="Previous page"
              type="button"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              className="flex h-9 w-9 items-center justify-center rounded-md border border-[#d8e0ea] text-[#465366] disabled:opacity-40"
              disabled={meta.page >= meta.totalPages}
              onClick={() => onPageChange(meta.page + 1)}
              title="Next page"
              type="button"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
