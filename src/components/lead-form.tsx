"use client";

import { LoaderCircle } from "lucide-react";
import { useState, useTransition } from "react";

type FormState = {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  goal: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  teamSize: "",
  goal: "",
};

export function LeadForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [result, setResult] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setFormState((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);

    startTransition(async () => {
      try {
        const response = await fetch("/api/lead", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formState),
        });

        const payload = (await response.json()) as { message?: string };

        if (!response.ok) {
          throw new Error(payload.message ?? "Unable to submit the form");
        }

        setFormState(initialState);
        setResult({
          type: "success",
          message:
            payload.message ??
            "Thanks! Your request has been captured successfully.",
        });
      } catch (error) {
        setResult({
          type: "error",
          message:
            error instanceof Error
              ? error.message
              : "Something went wrong while sending your request.",
        });
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Name</span>
          <input
            required
            type="text"
            value={formState.name}
            onChange={(event) => updateField("name", event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
            placeholder="Your full name"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Work email</span>
          <input
            required
            type="email"
            value={formState.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
            placeholder="you@company.com"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Company</span>
          <input
            required
            type="text"
            value={formState.company}
            onChange={(event) => updateField("company", event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
            placeholder="Company name"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Team size</span>
          <select
            required
            value={formState.teamSize}
            onChange={(event) => updateField("teamSize", event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
          >
            <option value="">Select team size</option>
            <option value="1-50">1-50</option>
            <option value="51-200">51-200</option>
            <option value="201-1000">201-1000</option>
            <option value="1000+">1000+</option>
          </select>
        </label>
      </div>

      <label className="space-y-2">
        <span className="text-sm font-medium text-slate-700">
          What are you solving for?
        </span>
        <textarea
          required
          rows={5}
          value={formState.goal}
          onChange={(event) => updateField("goal", event.target.value)}
          className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
          placeholder="Tell us about your onboarding, capability-building, or leadership program goals."
        />
      </label>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-500"
      >
        {isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
        {isPending ? "Sending request..." : "Request a Demo"}
      </button>

      {result ? (
        <p
          className={`rounded-2xl px-4 py-3 text-sm ${
            result.type === "success"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
          }`}
        >
          {result.message}
        </p>
      ) : null}
    </form>
  );
}
