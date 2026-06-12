"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { useCourseFacultyOptions } from "../hooks/use-course-faculty-options";
import { useCourses } from "../hooks/use-courses";
import { CourseForm } from "./course-form";
import { CourseTable } from "./course-table";

export function CoursesPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const coursesQuery = useCourses({
    page,
    pageSize: 10,
    search: search || undefined,
  });
  const facultyOptionsQuery = useCourseFacultyOptions();

  return (
    <div className="space-y-4 px-5 py-6 sm:px-8">
      <CourseForm
        facultyOptions={facultyOptionsQuery.data ?? []}
        isOptionsLoading={facultyOptionsQuery.isLoading}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="block max-w-xl flex-1">
          <span className="sr-only">Search courses</span>
          <div className="flex h-11 items-center gap-2 rounded-md border border-[#d8e0ea] bg-white px-3">
            <Search className="h-4 w-4 text-[#667085]" />
            <input
              className="h-full flex-1 bg-transparent text-sm outline-none"
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search courses"
              type="search"
              value={search}
            />
          </div>
        </label>
      </div>

      <CourseTable
        courses={coursesQuery.data?.data ?? []}
        facultyOptions={facultyOptionsQuery.data ?? []}
        isError={coursesQuery.isError}
        isFacultyOptionsLoading={facultyOptionsQuery.isLoading}
        isLoading={coursesQuery.isLoading}
        meta={coursesQuery.data?.meta}
        onPageChange={setPage}
      />
    </div>
  );
}
