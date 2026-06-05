"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { useInstitutions } from "../hooks/use-institutions";
import { InstitutionForm } from "./institution-form";
import { InstitutionTable } from "./institution-table";

export function InstitutionsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const institutionsQuery = useInstitutions({
    page,
    pageSize: 10,
    search: search || undefined,
  });

  return (
    <div className="px-5 py-6 sm:px-8">
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.4fr]">
        <InstitutionForm />

        <div className="space-y-4">
          <label className="flex h-11 items-center gap-2 rounded-md border border-[#d8e0ea] bg-white px-3">
            <Search className="h-4 w-4 text-[#667085]" />
            <span className="sr-only">Search institutions</span>
            <input
              className="h-full w-full bg-transparent text-sm outline-none"
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search institutions"
              type="search"
              value={search}
            />
          </label>

          <InstitutionTable
            institutions={institutionsQuery.data?.data ?? []}
            isError={institutionsQuery.isError}
            isLoading={institutionsQuery.isLoading}
            meta={institutionsQuery.data?.meta}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
}
