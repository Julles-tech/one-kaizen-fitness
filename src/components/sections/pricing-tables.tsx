"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import {
  gymUseMembers,
  gymUseWalkIn,
  coachingMembers,
  coachingWalkIn,
  boxingCircuit,
  memberPerks,
  walkInPerks,
  type RateRow,
} from "@/content/pricing";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

function RateTable({ rows, title }: { rows: RateRow[]; title: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-left">
        <caption className="sr-only">{title}</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="py-3 pr-4 font-mono text-xs uppercase tracking-widest text-steel">
              Term
            </th>
            <th scope="col" className="py-3 px-4 font-mono text-xs uppercase tracking-widest text-steel">
              Student
            </th>
            <th scope="col" className="py-3 pl-4 font-mono text-xs uppercase tracking-widest text-steel">
              Regular
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.term} className="border-b border-line last:border-0">
              <td className="py-3.5 pr-4 text-sm text-ink">{row.term}</td>
              <td className="py-3.5 px-4 font-display text-lg text-electric">₱{row.student.toLocaleString()}</td>
              <td className="py-3.5 pl-4 font-display text-lg text-ink-soft">₱{row.regular.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ToggleGroup({
  value,
  onChange,
}: {
  value: "member" | "walkin";
  onChange: (v: "member" | "walkin") => void;
}) {
  return (
    <div className="inline-flex rounded-sm border border-line p-1">
      {(["member", "walkin"] as const).map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          className={cn(
            "focus-ring rounded-xs px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors",
            value === v ? "bg-electric text-[#06090b]" : "text-ink-soft hover:text-ink"
          )}
        >
          {v === "member" ? "Member Rates" : "Walk-in Rates"}
        </button>
      ))}
    </div>
  );
}

export function GymUsePricing() {
  const [mode, setMode] = useState<"member" | "walkin">("member");
  const rows = mode === "member" ? gymUseMembers : gymUseWalkIn;
  const perks = mode === "member" ? memberPerks : walkInPerks;

  return (
    <Card className="p-7 sm:p-9">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h3 className="font-display text-2xl uppercase tracking-wide text-ink">Open Gym Access</h3>
        <ToggleGroup value={mode} onChange={setMode} />
      </div>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5">
        {perks.map((perk) => (
          <span key={perk} className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-steel">
            <Check size={12} className="text-electric" /> {perk}
          </span>
        ))}
      </div>
      <div className="mt-6">
        <RateTable rows={rows} title="Open gym access rates" />
      </div>
    </Card>
  );
}

export function CoachingPricing() {
  const [mode, setMode] = useState<"member" | "walkin">("member");
  const rows = mode === "member" ? coachingMembers : coachingWalkIn;

  return (
    <Card className="p-7 sm:p-9">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h3 className="font-display text-2xl uppercase tracking-wide text-ink">Personal Coaching</h3>
        <ToggleGroup value={mode} onChange={setMode} />
      </div>
      <div className="mt-6">
        <RateTable rows={rows} title="Personal coaching rates" />
      </div>
    </Card>
  );
}

export function BoxingPricing() {
  return (
    <Card className="p-7 sm:p-9">
      <h3 className="font-display text-2xl uppercase tracking-wide text-ink">
        Boxing &amp; Circuit Training
      </h3>
      <p className="mt-1 text-sm text-ink-soft">Same rate whether you’re a member or walk-in.</p>
      <div className="mt-6">
        <RateTable rows={boxingCircuit} title="Boxing and circuit training rates" />
      </div>
    </Card>
  );
}
