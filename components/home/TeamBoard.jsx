"use client";

import { motion, useReducedMotion } from "motion/react";

// The hero visual: a startup's team board where open seats get filled one by one
const seats = [
  { role: "Founder", name: "Tanvir Ahmed", initials: "TA", color: "#3b4bdb", filled: true },
  { role: "Full-stack developer", name: "Nadia Islam", initials: "NI", color: "#12b886" },
  { role: "Product designer", name: "Arif Hossain", initials: "AH", color: "#f59f00" },
  { role: "Growth marketer", open: true },
];

export default function TeamBoard() {
  const reduce = useReducedMotion();
  const delay = (i) => (reduce ? 0 : 0.6 + i * 0.7);

  return (
    <div className="relative mx-auto w-full max-w-md">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-[1.5rem] border border-base-300 bg-base-100 p-6 shadow-[0_24px_60px_-30px_rgba(20,22,43,0.35)]"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-secondary font-display text-lg font-bold text-secondary-content">
            K
          </div>
          <div>
            <p className="font-display text-lg font-bold">Kotha Health</p>
            <p className="text-sm text-base-content/60">Voice notes for rural clinics</p>
          </div>
          <span className="ml-auto shrink-0 whitespace-nowrap rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
            Pre-seed
          </span>
        </div>

        <p className="mt-6 text-sm font-semibold text-base-content/70">Team</p>
        <ul className="mt-3 space-y-2.5">
          {seats.map((seat, i) => (
            <li
              key={seat.role}
              className="flex items-center gap-3 rounded-xl border border-base-300 px-3 py-2.5"
            >
              {seat.open ? (
                <>
                  <motion.span
                    className="grid h-9 w-9 place-items-center rounded-full border-2 border-dashed border-primary/50 text-primary"
                    animate={reduce ? {} : { scale: [1, 1.08, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity, delay: delay(3) }}
                  >
                    +
                  </motion.span>
                  <div>
                    <p className="text-sm font-semibold">{seat.role}</p>
                    <p className="text-xs text-primary">Open seat, 6 applicants</p>
                  </div>
                </>
              ) : (
                <>
                  <motion.span
                    initial={seat.filled || reduce ? false : { scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18, delay: delay(i) }}
                    className="grid h-9 w-9 place-items-center rounded-full text-xs font-bold text-white"
                    style={{ background: seat.color }}
                  >
                    {seat.initials}
                  </motion.span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{seat.role}</p>
                    <motion.p
                      initial={seat.filled || reduce ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: delay(i) + 0.15 }}
                      className="text-xs text-base-content/60"
                    >
                      {seat.name}
                    </motion.p>
                  </div>
                  {!seat.filled && (
                    <motion.span
                      initial={reduce ? false : { opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: delay(i) + 0.2 }}
                      className="ml-auto text-xs font-semibold text-success"
                    >
                      Joined
                    </motion.span>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* a new application arrives */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: delay(3) + 0.3, duration: 0.4 }}
        className="absolute -bottom-6 -left-2 flex items-center gap-3 rounded-xl border border-base-300 bg-base-100 px-4 py-3 shadow-lg sm:-left-10"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-xs font-bold text-accent-content">
          RS
        </span>
        <div>
          <p className="text-sm font-semibold">Rafi applied</p>
          <p className="text-xs text-base-content/60">Growth marketer, 92% skill match</p>
        </div>
      </motion.div>
    </div>
  );
}
