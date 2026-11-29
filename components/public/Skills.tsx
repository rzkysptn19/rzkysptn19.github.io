import React from "react";
import { Server, Network, Layers, Code2 } from "lucide-react";
import { portfolioData, SkillGroup } from "@/data/portfolio-data";

export function Skills() {
  const getGroupStyle = (tone: SkillGroup["tone"]) => {
    if (tone === "emerald") {
      return {
        icon: Network,
        iconBox: "bg-emerald-950/60 border-emerald-500/25 text-emerald-400",
        badge: "border-emerald-500/30 bg-emerald-950/40 text-emerald-300",
        levelPill: "text-emerald-300 font-mono",
      };
    }
    if (tone === "amber") {
      return {
        icon: Layers,
        iconBox: "bg-amber-950/60 border-amber-500/25 text-amber-400",
        badge: "border-amber-500/30 bg-amber-950/40 text-amber-300",
        levelPill: "text-amber-300 font-mono",
      };
    }
    return {
      icon: Code2,
      iconBox: "bg-cyan-950/60 border-cyan-500/25 text-cyan-400",
      badge: "border-cyan-500/30 bg-cyan-950/40 text-cyan-300",
      levelPill: "text-cyan-300 font-mono",
    };
  };

  return (
    <section id="skills" className="py-16 md:py-20 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-sans font-semibold text-cyan-400 mb-2 tracking-normal">
          {portfolioData.skillsSection.label}
        </p>

        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {portfolioData.skillsSection.title}
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            {portfolioData.skillsSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {portfolioData.skills.groups.map((group, idx) => {
            const style = getGroupStyle(group.tone);
            const Icon = style.icon;
            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-800 bg-[#0f1420] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${style.iconBox}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white leading-tight">
                        {group.title}
                      </h3>
                      <span
                        className={`mt-1.5 inline-block rounded-md border px-2 py-0.5 text-[11px] font-sans font-medium ${style.badge}`}
                      >
                        {group.badgeText}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    {group.description}
                  </p>

                  <ul className="space-y-2.5">
                    {group.skills.map((skill, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-between gap-2.5 rounded-lg border border-slate-800 bg-[#080b11] px-3.5 py-2.5 text-xs"
                      >
                        <span className="font-semibold text-slate-100">{skill.name}</span>
                        <span
                          className={`text-[11px] text-right shrink-0 ${style.levelPill}`}
                        >
                          {skill.levelNote}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
