"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { useMyCourses } from "../hooks/use-my-courses";
import { MyCoursesTable } from "./my-courses-table";

export function MyCoursesPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const coursesQuery = useMyCourses({
    page,
    pageSize: 10,
    search: search || undefined,
  });

  return (
    <div className="space-y-4 px-5 py-6 sm:px-8">
      <label className="block max-w-xl">
        <span className="sr-only">Search my courses</span>
        <div className="flex h-11 items-center gap-2 rounded-md border border-[#d8e0ea] bg-white px-3">
          <Search className="h-4 w-4 text-[#667085]" />
          <input
            className="h-full flex-1 bg-transparent text-sm outline-none"
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search my courses"
            type="search"
            value={search}
          />
        </div>
      </label>

      <MyCoursesTable
        courses={coursesQuery.data?.data ?? []}
        isError={coursesQuery.isError}
        isLoading={coursesQuery.isLoading}
        meta={coursesQuery.data?.meta}
        onPageChange={setPage}
      />
    </div>
  );
}
