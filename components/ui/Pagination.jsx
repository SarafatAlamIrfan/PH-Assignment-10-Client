"use client";

import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// numbered pages with previous / next
export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  // show at most 5 page numbers around the current page
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = [];
  for (let i = start; i <= Math.min(totalPages, start + 4); i++) pages.push(i);

  return (
    <nav className="flex items-center justify-center gap-1.5" aria-label="Pagination">
      <button
        className="btn btn-sm btn-ghost"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
      >
        <FiChevronLeft /> Prev
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`btn btn-sm btn-square ${p === page ? "btn-primary" : "btn-ghost"}`}
          aria-current={p === page ? "page" : undefined}
        >
          {p}
        </button>
      ))}
      <button
        className="btn btn-sm btn-ghost"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
      >
        Next <FiChevronRight />
      </button>
    </nav>
  );
}
