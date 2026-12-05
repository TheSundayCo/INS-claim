import React from "react";

export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();

  let classes = "bg-slate-100 text-slate-700 border-slate-200";
  if (
    normalized.includes("submitted") ||
    normalized.includes("ready") ||
    normalized.includes("retrieved") ||
    normalized.includes("uploaded") ||
    normalized.includes("pass") ||
    normalized.includes("consistent")
  ) {
    classes = "bg-emerald-50 text-emerald-800 border-emerald-200";
  } else if (
    normalized.includes("review required") ||
    normalized.includes("medium") ||
    normalized.includes("connecting") ||
    normalized.includes("collecting")
  ) {
    classes = "bg-amber-50 text-amber-800 border-amber-200";
  } else if (
    normalized.includes("exception") ||
    normalized.includes("elevated") ||
    normalized.includes("high") ||
    normalized.includes("attention") ||
    normalized.includes("unavailable")
  ) {
    classes = "bg-rose-50 text-rose-800 border-rose-200";
  } else if (normalized.includes("reviewed")) {
    classes = "bg-indigo-50 text-indigo-800 border-indigo-200";
  }

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${classes}`}
    >
      {status}
    </span>
  );
}
