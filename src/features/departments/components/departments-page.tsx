"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { useDepartments } from "../hooks/use-departments";
import type { Department } from "../types/department";
import { DepartmentForm } from "./department-form";
import { DepartmentTable } from "./department-table";

export function DepartmentsPage() {
  const [editingDepartment, setEditingDepartment] =
    useState<Department | null>(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const departmentsQuery = useDepartments({
    page,
    pageSize: 10,
    search: search || undefined,
  });

  return (
    <div className="px-5 py-6 sm:px-8">
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.4fr]">
        <DepartmentForm
          editingDepartment={editingDepartment}
          onCancelEdit={() => setEditingDepartment(null)}
        />

        <div className="space-y-4">
          <label className="flex h-11 items-center gap-2 rounded-md border border-[#d8e0ea] bg-white px-3">
            <Search className="h-4 w-4 text-[#667085]" />
            <span className="sr-only">Search departments</span>
            <input
              className="h-full w-full bg-transparent text-sm outline-none"
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search departments"
              type="search"
              value={search}
            />
          </label>

          <DepartmentTable
            departments={departmentsQuery.data?.data ?? []}
            isError={departmentsQuery.isError}
            isLoading={departmentsQuery.isLoading}
            meta={departmentsQuery.data?.meta}
            onEdit={setEditingDepartment}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
}
