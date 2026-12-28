"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FiSearch } from "react-icons/fi";
import StartupCard from "@/components/cards/StartupCard";
import FilterChips from "@/components/ui/FilterChips";
import SearchInput from "@/components/ui/SearchInput";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/ui/EmptyState";
import Loader from "@/components/ui/Loader";
import useDebounce from "@/lib/useDebounce";
import { INDUSTRIES } from "@/lib/constants";

export default function StartupBrowser() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const [search, setSearch] = useState(params.get("search") || "");
  const [industries, setIndustries] = useState(params.get("industry")?.split(",").filter(Boolean) || []);
  const [page, setPage] = useState(Number(params.get("page")) || 1);
  const [data, setData] = useState({ startups: [], total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    const query = new URLSearchParams();
    if (debouncedSearch) query.set("search", debouncedSearch);
    if (industries.length) query.set("industry", industries.join(","));
    if (page > 1) query.set("page", page);
    router.replace(`${pathname}${query.toString() ? `?${query}` : ""}`, { scroll: false });

    query.set("page", page);
    query.set("limit", 9);
    setLoading(true);
    fetch(`/server/startups?${query}`)
      .then((res) => res.json())
      .then((result) => setData(result))
      .catch(() => setData({ startups: [], total: 0, totalPages: 0 }))
      .finally(() => setLoading(false));
  }, [debouncedSearch, industries, page, pathname, router]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="grid gap-4 rounded-box border border-base-300 bg-base-100 p-5">
        <SearchInput
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Search startups by name"
        />
        <FilterChips
          options={INDUSTRIES}
          selected={industries}
          onChange={(value) => {
            setIndustries(value);
            setPage(1);
          }}
        />
      </div>

      <p className="mt-6 text-sm text-base-content/60">
        {loading ? "Searching..." : `${data.total} startup${data.total === 1 ? "" : "s"} found`}
      </p>

      <div className="mt-4">
        {loading ? (
          <Loader label="Loading startups..." />
        ) : data.startups.length === 0 ? (
          <EmptyState
            icon={<FiSearch />}
            title="No startups match your search"
            text="Try a different name or remove some industry filters."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.startups.map((startup) => (
              <StartupCard key={startup._id} startup={startup} />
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
