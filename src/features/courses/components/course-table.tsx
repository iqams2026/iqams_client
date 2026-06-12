"use client";

import { Check, ChevronLeft, ChevronRight, Loader2, UserPlus } from "lucide-react";
import { useState } from "react";

import { useAssignCourseFaculty } from "../hooks/use-assign-course-faculty";
import type {
  Course,
  CourseFacultyOption,
  PaginationMeta,
} from "../types/course";

type CourseTableProps = {
  courses: Course[];
  facultyOptions: CourseFacultyOption[];
  isError: boolean;
  isFacultyOptionsLoading: boolean;
  isLoading: boolean;
  meta?: PaginationMeta;
  onPageChange: (page: number) => void;
};

export function CourseTable({
  courses,
  facultyOptions,
  isError,
  isFacultyOptionsLoading,
  isLoading,
  meta,
  onPageChange,
}: CourseTableProps) {
  const assignFaculty = useAssignCourseFaculty();
  const [selectedFacultyByCourse, setSelectedFacultyByCourse] = useState<
    Record<string, string>
  >({});

  return (
    <section className="rounded-lg border border-[#d8e0ea] bg-white">
      <div className="flex flex-col gap-3 border-b border-[#e4eaf0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold">Department Courses</h2>
          <p className="text-sm text-[#667085]">
            Assign active faculty members to courses in your department.
          </p>
        </div>
        <span className="w-fit rounded-md border border-[#d8e0ea] px-3 py-1 text-sm font-semibold text-[#465366]">
          {meta?.total ?? courses.length} courses
        </span>
      </div>

      {isLoading ? (
        <div className="flex min-h-64 items-center justify-center gap-2 text-sm font-semibold text-[#667085]">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading courses
        </div>
      ) : null}

      {!isLoading && isError ? (
        <div className="min-h-64 px-5 py-10 text-center">
          <p className="font-semibold text-[#172033]">Unable to load courses.</p>
          <p className="mt-2 text-sm text-[#667085]">
            Please refresh or sign in again.
          </p>
        </div>
      ) : null}

      {!isLoading && !isError && courses.length === 0 ? (
        <div className="min-h-64 px-5 py-10 text-center">
          <p className="font-semibold text-[#172033]">No courses found.</p>
          <p className="mt-2 text-sm text-[#667085]">
            Add department courses before assigning faculty ownership.
          </p>
        </div>
      ) : null}

      {!isLoading && !isError && courses.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-[#f8fafc] text-xs uppercase text-[#667085]">
              <tr>
                <th className="px-5 py-3 font-bold">Course</th>
                <th className="px-5 py-3 font-bold">Department</th>
                <th className="px-5 py-3 font-bold">Credits</th>
                <th className="px-5 py-3 font-bold">Current Faculty</th>
                <th className="px-5 py-3 font-bold">Assign Faculty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e4eaf0]">
              {courses.map((course) => {
                const selectedFacultyId =
                  selectedFacultyByCourse[course.id] ?? course.facultyId ?? "";
                const isSaving =
                  assignFaculty.isPending &&
                  assignFaculty.variables?.courseId === course.id;

                return (
                  <tr className="align-top" key={course.id}>
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#172033]">
                        {course.courseCode}
                      </p>
                      <p className="mt-1 text-sm text-[#667085]">
                        {course.courseTitle}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold">{course.department.name}</p>
                    </td>
                    <td className="px-5 py-4 font-semibold">
                      {course.credits}
                    </td>
                    <td className="px-5 py-4">
                      {course.assignedFaculty ? (
                        <div>
                          <p className="font-semibold">
                            {course.assignedFaculty.fullName}
                          </p>
                          <p className="mt-1 text-sm text-[#667085]">
                            {course.assignedFaculty.email}
                          </p>
                        </div>
                      ) : (
                        <span className="rounded-md border border-[#fed7aa] bg-[#fff7ed] px-2 py-1 text-xs font-bold text-[#9a3412]">
                          Unassigned
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex min-w-80 items-center gap-2">
                        <label className="flex-1">
                          <span className="sr-only">
                            Assign faculty to {course.courseCode}
                          </span>
                          <select
                            className="h-10 w-full rounded-md border border-[#d8e0ea] bg-white px-3 text-sm outline-none transition focus:border-[#7c2d12]"
                            disabled={isFacultyOptionsLoading || isSaving}
                            onChange={(event) => {
                              setSelectedFacultyByCourse((current) => ({
                                ...current,
                                [course.id]: event.target.value,
                              }));
                            }}
                            value={selectedFacultyId}
                          >
                            <option value="">Unassigned</option>
                            {facultyOptions.map((faculty) => (
                              <option key={faculty.id} value={faculty.id}>
                                {faculty.fullName}
                              </option>
                            ))}
                          </select>
                        </label>
                        <button
                          className="flex h-10 w-10 items-center justify-center rounded-md bg-[#7c2d12] text-white transition hover:bg-[#9a3412] disabled:cursor-not-allowed disabled:bg-[#d8e0ea] disabled:text-[#667085]"
                          disabled={isSaving || selectedFacultyId === (course.facultyId ?? "")}
                          onClick={() => {
                            assignFaculty.mutate({
                              courseId: course.id,
                              facultyId: selectedFacultyId || null,
                            });
                          }}
                          title={`Save faculty assignment for ${course.courseCode}`}
                          type="button"
                        >
                          {isSaving ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : selectedFacultyId ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <UserPlus className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                      {assignFaculty.isError &&
                      assignFaculty.variables?.courseId === course.id ? (
                        <p className="mt-2 text-xs font-semibold text-[#b42318]">
                          Unable to save assignment.
                        </p>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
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
