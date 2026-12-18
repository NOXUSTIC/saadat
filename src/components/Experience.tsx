import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Microscope } from "lucide-react";
import { experience, awards, research } from "@/data/portfolio";

const Experience = () => {
  return (
    <section id="experience" className="section">
      <h2 className="section-title animate-fade-in">Experience</h2>

      <div className="relative max-w-3xl mx-auto mt-12">
        <div className="absolute left-3 top-2 bottom-2 w-px bg-[#053F5C]" />
        <div className="space-y-10">
          {experience.map((e) => (
            <div key={e.role + e.period} className="relative pl-12">
              <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full border-2 border-[#30A5FF] bg-background" />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="text-xl font-bold">{e.role}</h3>
                <span className="text-sm text-foreground/60 whitespace-nowrap">{e.period}</span>
              </div>
              <div className="text-[#30A5FF] mb-2">
                {e.url ? (
                  <a href={e.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {e.org}
                  </a>
                ) : (
                  e.org
                )}
              </div>
              <ul className="list-disc pl-5 space-y-1 text-foreground/80">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-20">
        <Card className="border-[#053F5C]">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-1 flex items-center">
              <Microscope className="w-6 h-6 mr-2 text-[#30A5FF]" />
              Research: {research.title}
            </h3>
            <p className="text-sm text-foreground/60 mb-3">{research.context}</p>
            <p className="italic mb-4">{research.subtitle}</p>
            <ul className="list-disc pl-5 space-y-1 text-foreground/80 mb-6">
              {research.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="grid grid-cols-3 gap-3">
              {research.metrics.map((m) => (
                <div key={m.label} className="rounded-md bg-[#053F5C]/20 p-3 text-center">
                  <div className="text-xl font-bold text-[#30A5FF]">{m.value}</div>
                  <div className="text-xs text-foreground/70">{m.label}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#053F5C]">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <Trophy className="w-6 h-6 mr-2 text-[#30A5FF]" />
              Honors &amp; Awards
            </h3>
            <ul className="space-y-4">
              {awards.map((a) => (
                <li key={a.title + a.detail} className="border-l-2 border-[#30A5FF] pl-4">
                  <div className="font-semibold">{a.title}</div>
                  <div className="text-foreground/70 text-sm">
                    {a.detail}
                    {a.team ? ` · ${a.team}` : ""}
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Experience;
