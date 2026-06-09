"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { useHods } from "../hooks/use-hods";
import type { Hod } from "../types/hod";
import { HodForm } from "./hod-form";
import { HodTable } from "./hod-table";

export function HodsPage() {
  const [editingHod, setEditingHod] = useState<Hod | null>(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const hodsQuery = useHods({
    page,
    pageSize: 10,
    search: search || undefined,
  });

  return (
    <div className="px-5 py-6 sm:px-8">
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.4fr]">
        <HodForm
          editingHod={editingHod}
          onCancelEdit={() => setEditingHod(null)}
        />

        <div className="space-y-4">
          <label className="flex h-11 items-center gap-2 rounded-md border border-[#d8e0ea] bg-white px-3">
            <Search className="h-4 w-4 text-[#667085]" />
            <span className="sr-only">Search HODs</span>
            <input
              className="h-full w-full bg-transparent text-sm outline-none"
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search HODs"
              type="search"
              value={search}
            />
          </label>

          <HodTable
            hods={hodsQuery.data?.data ?? []}
            isError={hodsQuery.isError}
            isLoading={hodsQuery.isLoading}
            meta={hodsQuery.data?.meta}
            onEdit={setEditingHod}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
}
