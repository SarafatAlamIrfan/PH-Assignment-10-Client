"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FiSearch, FiSliders } from "react-icons/fi";
import OpportunityCard from "@/components/cards/OpportunityCard";
import FilterChips from "@/components/ui/FilterChips";
import SearchInput from "@/components/ui/SearchInput";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/ui/EmptyState";
import Loader from "@/components/ui/Loader";
import useDebounce from "@/lib/useDebounce";
import { useSession } from "@/lib/auth-client";
import { INDUSTRIES, WORK_TYPES } from "@/lib/constants";

export default function OpportunityBrowser() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const { data: session } = useSession();
  const userSkills = session?.user?.role === "collaborator" ? session.user.skills : null;

  const list = (key) => params.get(key)?.split(",").filter(Boolean) || [];
  const [search, setSearch] = useState(params.get("search") || "");
  const [workTypes, setWorkTypes] = useState(list("workType"));
  const [industries, setIndustries] = useState(list("industry"));
  const [sort, setSort] = useState(params.get("sort") || "newest");
  const [page, setPage] = useState(Number(params.get("page")) || 1);
  const [showFilters, setShowFilters] = useState(false);
  const [data, setData] = useState({ opportunities: [], total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    const query = new URLSearchParams();
    if (debouncedSearch) query.set("search", debouncedSearch);
    if (workTypes.length) query.set("workType", workTypes.join(","));
    if (industries.length) query.set("industry", industries.join(","));
    if (sort !== "newest") query.set("sort", sort);
    if (page > 1) query.set("page", page);
    router.replace(`${pathname}${query.toString() ? `?${query}` : ""}`, { scroll: false });

    query.set("page", page);
    query.set("limit", 9);
    setLoading(true);
    fetch(`/server/opportunities?${query}`)
      .then((res) => res.json())
      .then((result) => setData(result))
      .catch(() => setData({ opportunities: [], total: 0, totalPages: 0 }))
      .finally(() => setLoading(false));
  }, [debouncedSearch, workTypes, industries, sort, page, pathname, router]);

  const resetPage = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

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
            <select
              className="select select-bordered"
              value={sort}
              onChange={(e) => resetPage(setSort)(e.target.value)}
              aria-label="Sort opportunities"
            >
              <option value="newest">Newest first</option>
              <option value="deadline">Deadline soonest</option>
            </select>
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
                  setPage(1);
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
          : `${data.total} opportunit${data.total === 1 ? "y" : "ies"} found${
              data.totalPages > 1 ? `, page ${page} of ${data.totalPages}` : ""
            }`}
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
              <OpportunityCard key={opportunity._id} opportunity={opportunity} userSkills={userSkills} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-10">
        <Pagination
          page={page}
          totalPages={data.totalPages}
          onChange={(p) => {
            setPage(p);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      </div>
    </div>
  );
}
