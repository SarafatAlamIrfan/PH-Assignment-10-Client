export function formatDate(value, options = { day: "numeric", month: "short", year: "numeric" }) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", options);
}

// "in 5 days", "today", "closed"
export function deadlineLabel(value) {
  const days = Math.ceil((new Date(value) - new Date()) / (1000 * 60 * 60 * 24));
  if (days < 0) return { text: "Closed", closed: true };
  if (days === 0) return { text: "Closes today", closed: false };
  if (days === 1) return { text: "Closes tomorrow", closed: false };
  return { text: `${days} days left`, closed: false };
}

export function timeAgo(value) {
  const seconds = Math.floor((Date.now() - new Date(value)) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(value);
}

// skills string "React, Node" -> ["react", "node"]
export function skillList(value) {
  if (Array.isArray(value)) return value;
  return (value || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

// how many required skills the user already has (0 - 100)
export function skillMatch(userSkills, requiredSkills) {
  const mine = skillList(userSkills).map((s) => s.toLowerCase());
  const needed = skillList(requiredSkills).map((s) => s.toLowerCase());
  if (!mine.length || !needed.length) return null;
  const matched = needed.filter((skill) =>
    mine.some((m) => m === skill || m.includes(skill) || skill.includes(m))
  );
  return Math.round((matched.length / needed.length) * 100);
}

export const avatarFallback =
  "https://api.dicebear.com/9.x/initials/svg?backgroundColor=3b4bdb&seed=";
