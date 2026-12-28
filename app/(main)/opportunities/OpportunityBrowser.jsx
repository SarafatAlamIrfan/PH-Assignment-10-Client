"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FiSearch, FiSliders } from "react-icons/fi";
import OpportunityCard from "@/components/cards/OpportunityCard";
import FilterChips from "@/components/ui/FilterChips";
import SearchInput from "@/components/ui/SearchInput";
import EmptyState from "@/components/ui/EmptyState";
import Loader from "@/components/ui/Loader";
import useDebounce from "@/lib/useDebounce";
import { INDUSTRIES, WORK_TYPES } from "@/lib/constants";

export default function OpportunityBrowser() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const list = (key) => params.get(key)?.split(",").filter(Boolean) || [];
  const [search, setSearch] = useState(params.get("search") || "");
  const [workTypes, setWorkTypes] = useState(list("workType"));
  const [industries, setIndustries] = useState(list("industry"));
  const [showFilters, setShowFilters] = useState(false);
  const [data, setData] = useState({ opportunities: [], total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    const query = new URLSearchParams();
    if (debouncedSearch) query.set("search", debouncedSearch);
    if (workTypes.length) query.set("workType", workTypes.join(","));
    if (industries.length) query.set("industry", industries.join(","));
    router.replace(`${pathname}${query.toString() ? `?${query}` : ""}`, { scroll: false });

    query.set("limit", 30);
    setLoading(true);
    fetch(`/server/opportunities?${query}`)
      .then((res) => res.json())
      .then((result) => setData(result))
      .catch(() => setData({ opportunities: [], total: 0, totalPages: 0 }))
      .finally(() => setLoading(false));
  }, [debouncedSearch, workTypes, industries, pathname, router]);

  const resetPage = (setter) => (value) => setter(value);

  const filterCount = workTypes.length + industries.length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="rounded-box border border-base-300 bg-base-100 p-5">
        <div className="flex flex-col gap-3 md:flex-row">
          <SearchInput
            value={search}
            onChange={resetPage(setSearch)}
            placeholder="Search by role title or skill, e.g. React, Figma, SEO"
          />
          <div className="flex gap-3">
            <button
              className="btn btn-outline"
              onClick={() => setShowFilters(!showFilters)}
              aria-expanded={showFilters}
            >
              <FiSliders /> Filters {filterCount > 0 && <span className="badge badge-primary badge-sm">{filterCount}</span>}
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="mt-5 grid gap-5 border-t border-base-300 pt-5">
            <div>
              <p className="mb-2 text-sm font-semibold">Work type</p>
              <FilterChips options={WORK_TYPES} selected={workTypes} onChange={resetPage(setWorkTypes)} />
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold">Industry</p>
              <FilterChips options={INDUSTRIES} selected={industries} onChange={resetPage(setIndustries)} />
            </div>
            {filterCount > 0 && (
              <button
                className="btn btn-ghost btn-sm justify-self-start"
                onClick={() => {
                  setWorkTypes([]);
                  setIndustries([]);
                }}
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>

      <p className="mt-6 text-sm text-base-content/60">
        {loading
          ? "Searching..."
          : `${data.total} opportunit${data.total === 1 ? "y" : "ies"} found`}
      </p>

      <div className="mt-4">
        {loading ? (
          <Loader label="Loading opportunities..." />
        ) : data.opportunities.length === 0 ? (
          <EmptyState
            icon={<FiSearch />}
            title="No opportunities match your search"
            text="Try another skill or clear some filters."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.opportunities.map((opportunity) => (
              <OpportunityCard key={opportunity._id} opportunity={opportunity} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
