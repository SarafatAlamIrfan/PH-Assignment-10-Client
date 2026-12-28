"use client";

import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("forge");

  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") || "forge");
  }, []);

  const toggle = () => {
    const next = theme === "forge" ? "forge-dark" : "forge";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sf-theme", next);
    setTheme(next);
  };

  return (
    <button
      onClick={toggle}
      className="btn btn-ghost btn-circle btn-sm"
      aria-label={theme === "forge" ? "Switch to dark theme" : "Switch to light theme"}
      title={theme === "forge" ? "Dark theme" : "Light theme"}
    >
      {theme === "forge" ? <FiMoon className="text-lg" /> : <FiSun className="text-lg" />}
    </button>
  );
}
