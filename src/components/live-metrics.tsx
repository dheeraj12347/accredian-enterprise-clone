"use client";

import { useEffect, useState } from "react";

import type { Stat } from "@/lib/site-data";

type ApiResponse = {
  generatedAt: string;
  stats: Stat[];
};

export function LiveMetrics() {
  const [stats, setStats] = useState<Stat[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    let active = true;

    async function loadMetrics() {
      try {
        const response = await fetch("/api/highlights");

        if (!response.ok) {
          throw new Error("Failed to fetch highlight metrics");
        }

        const payload = (await response.json()) as ApiResponse;

        if (!active) {
          return;
        }

        setStats(payload.stats);
        setStatus("ready");
      } catch {
        if (active) {
          setStatus("error");
        }
      }
    }

    void loadMetrics();

    return () => {
      active = false;
    };
  }, []);

  if (status === "loading") {
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-28 animate-pulse rounded-3xl border border-white/60 bg-white/70"
          />
        ))}
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
        Live metrics could not be loaded right now. The rest of the page remains
        available.
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="rounded-[28px] border border-white/70 bg-white/85 p-5 shadow-lg shadow-sky-950/5 backdrop-blur"
        >
          <p className="text-3xl font-semibold tracking-tight text-slate-950">
            {stat.value}
          </p>
          <p className="mt-2 text-sm font-semibold text-slate-800">
            {stat.label}
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{stat.detail}</p>
        </article>
      ))}
    </div>
  );
}
