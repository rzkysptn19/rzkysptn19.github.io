import React from "react";
import { Github, Layers } from "lucide-react";

interface StatusBadgeProps {
  status: string;
}

export function CommercialStatusBadge({ status }: StatusBadgeProps) {
  if (status === "PRODUCTION_READY") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-950/40 px-2.5 py-1 text-xs font-medium text-emerald-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
        Teruji End-to-End
      </span>
    );
  }

  if (status === "FULLSTACK_APP") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/30 bg-cyan-950/40 px-2.5 py-1 text-xs font-medium text-cyan-300">
        <Layers className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
        Sistem Operasional
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0f1420] px-2.5 py-1 text-xs font-medium text-slate-300">
      <Github className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
      Open Source
    </span>
  );
}
