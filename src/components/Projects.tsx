import React from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Box, Cpu, ExternalLink, Github, Bot } from "lucide-react";
import { Link } from "react-router-dom";
import { featuredProjects, softwareProjects, profile, type Link as PLink } from "@/data/portfolio";

const ProjectLink = ({ link, primary }: { link: PLink; primary?: boolean }) => {
  const internal = link.url.startsWith("/");
  const icon = link.url.includes("github.com") ? (
    <Github className="w-4 h-4 mr-2" />
  ) : internal ? null : (
    <ExternalLink className="w-4 h-4 mr-2" />
  );
  const cls = primary ? "bg-[#053F5C] hover:bg-[#30A5FF] text-white" : "";
  return (
    <Button size="sm" variant={primary ? "default" : "outline"} className={cls} asChild>
      {internal ? (
        <Link to={link.url}>
          {link.url.startsWith("/3d") ? <Box className="w-4 h-4 mr-2" /> : <Cpu className="w-4 h-4 mr-2" />}
          {link.label}
        </Link>
      ) : (
        <a href={link.url} target="_blank" rel="noopener noreferrer">
          {icon}
          {link.label}
        </a>
      )}
    </Button>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="section">
      <h2 className="section-title animate-fade-in">Featured Work</h2>
      <p className="text-center text-foreground/70 max-w-2xl mx-auto -mt-2 mb-12">
        Hardware I have designed and shipped, from commercial sensor modules to competition robots.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredProjects.map((p, index) => (
          <Card
            key={p.id}
            className="overflow-hidden border-border hover:border-[#30A5FF]/60 hover:shadow-lg hover:shadow-[#30A5FF]/10 transition-all flex flex-col animate-fade-up group"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="h-52 overflow-hidden flex items-center justify-center bg-[#0b1118]">
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <Bot className="w-16 h-16 text-[#30A5FF]" />
              )}
            </div>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2 text-xs text-[#30A5FF] uppercase tracking-wide">
                <span>{p.kind}</span>
                <span className="text-foreground/50 whitespace-nowrap">{p.year}</span>
              </div>
              <CardTitle className="text-xl">{p.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="mb-3 text-foreground/90">{p.summary}</p>
              <ul className="space-y-1 text-sm text-foreground/70 list-disc pl-4 mb-4">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs px-2 py-1 bg-ocean/10 text-[#30A5FF]">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
              {p.links.map((l, i) => (
                <ProjectLink key={l.url} link={l} primary={i === 0} />
              ))}
            </CardFooter>
          </Card>
        ))}
      </div>

      <h3 className="text-2xl font-bold mt-20 mb-8 text-center">Software &amp; Machine Learning</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {softwareProjects.map((p) => (
          <Card key={p.id} className="border-border hover:border-[#30A5FF]/60 transition-colors flex flex-col">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between text-xs text-[#30A5FF] uppercase tracking-wide">
                <span>{p.kind}</span>
                <span className="text-foreground/50">{p.year}</span>
              </div>
              <CardTitle className="text-lg">{p.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-foreground/80 mb-3">
                {p.summary} {p.points.join(" ")}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs bg-ocean/10 text-[#30A5FF]">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
              {p.links.map((l) => (
                <ProjectLink key={l.url} link={l} />
              ))}
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-16 text-center animate-fade-up">
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <Button className="bg-[#053F5C] hover:bg-[#30A5FF] text-white" asChild>
            <Link to="/pcb-designs">
              <Cpu className="w-4 h-4 mr-2" />
              PCB Design Gallery
            </Link>
          </Button>
          <Button className="bg-[#053F5C] hover:bg-[#30A5FF] text-white" asChild>
            <Link to="/3d-models">
              <Box className="w-4 h-4 mr-2" />
              Interactive 3D Models
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              More on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
