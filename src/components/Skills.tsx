import React from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { skillCategories, workflow } from "@/data/portfolio";

const Skills = () => {
  return (
    <section id="skills" className="section bg-muted">
      <h2 className="section-title">How I Work</h2>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-20">
        {workflow.map((w) => (
          <div key={w.step} className="relative rounded-lg border border-border bg-background p-5">
            <div className="text-[#30A5FF] font-mono text-sm mb-2">{w.step}</div>
            <h3 className="font-bold mb-2">{w.title}</h3>
            <p className="text-sm text-foreground/75">{w.text}</p>
          </div>
        ))}
      </div>

      <h2 className="section-title">Skills &amp; Tools</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <Card key={category.title} className="overflow-hidden border-border hover:border-ocean transition-colors">
            <div className="h-2 bg-gradient-to-r from-ocean to-ocean-light"></div>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="bg-background hover:bg-ocean hover:text-white transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Skills;
