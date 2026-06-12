"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { useFaculty } from "../hooks/use-faculty";
import { FacultyForm } from "./faculty-form";
import { FacultyTable } from "./faculty-table";

export function FacultyPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const facultyQuery = useFaculty({
    page,
    pageSize: 10,
    search: search || undefined,
  });

  return (
    <div className="grid gap-6 px-5 py-6 sm:px-8 xl:grid-cols-[0.95fr_1.45fr]">
      <FacultyForm />

      <div className="space-y-4">
        <label className="block">
          <span className="sr-only">Search faculty</span>
          <div className="flex h-11 items-center gap-2 rounded-md border border-[#d8e0ea] bg-white px-3">
            <Search className="h-4 w-4 text-[#667085]" />
            <input
              className="h-full flex-1 bg-transparent text-sm outline-none"
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search faculty"
              type="search"
              value={search}
            />
          </div>
        </label>

        <FacultyTable
          faculty={facultyQuery.data?.data ?? []}
          isError={facultyQuery.isError}
          isLoading={facultyQuery.isLoading}
          meta={facultyQuery.data?.meta}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
