"use client";

import { FiSearch, FiX } from "react-icons/fi";

export default function SearchInput({ value, onChange, placeholder }) {
  return (
    <label className="input input-bordered flex w-full items-center gap-2">
      <FiSearch className="text-base-content/50" />
      <input
        type="search"
        className="grow"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button type="button" onClick={() => onChange("")} aria-label="Clear search">
          <FiX />
        </button>
      )}
    </label>
  );
}
