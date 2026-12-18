import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Cpu, CircuitBoard, Cog, Rocket } from "lucide-react";
import Typewriter from "./Typewriter";
import { stats, education } from "@/data/portfolio";

const paragraph1 =
  "I'm Saadat S. Rahman, Technical Lead at BOT Engineers in Dhaka. I take robotics hardware from a blank page to a product on the shelf: schematic capture, multi-layer PCB layout, firmware, mechanical design and system integration.";

const paragraph2 =
  "I like to check designs before they reach the fab: automated ERC/DRC on every board, SPICE simulation for power and timing circuits, and testing firmware against a simulated robot before I trust it on hardware.";

const paragraph3 =
  "Right now I'm building a RoboTracer for the All Japan Micromouse Contest around an STM32H7, and growing BOT Engineers' line of sensor and drive modules for robot builders.";

const cards = [
  {
    icon: <CircuitBoard className="w-6 h-6 mr-2 text-[#30A5FF]" />,
    title: "Hardware first",
    text: "Multi-layer PCBs, power stages, motor drivers and sensor arrays, checked with ERC/DRC and prepared for fabrication at JLC or PCBWay.",
  },
  {
    icon: <Cpu className="w-6 h-6 mr-2 text-[#30A5FF]" />,
    title: "Embedded firmware",
    text: "Firmware for STM32, ESP32 and AVR, from low-level drivers to Arduino libraries other builders use, tested in simulation where I can.",
  },
  {
    icon: <Cog className="w-6 h-6 mr-2 text-[#30A5FF]" />,
    title: "Mechanical design",
    text: "Enclosures, chassis and gear trains in Fusion 360, SolidWorks and CadQuery, 3D printed or laser-cut.",
  },
  {
    icon: <Rocket className="w-6 h-6 mr-2 text-[#30A5FF]" />,
    title: education.degree,
    text: `${education.school} · ${education.period}`,
  },
];

const About = () => {
  return (
    <section id="about" className="section">
      <h2 className="section-title animate-fade-in">About Me</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 mb-12">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-[#053F5C] bg-[#053F5C]/10 p-5 text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#30A5FF]">{s.value}</div>
            <div className="text-sm text-foreground/70 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          <div className="text-lg min-h-16">
            <Typewriter text={paragraph1} delay={30} startDelay={300} className="text-lg" />
          </div>
          <div className="text-lg min-h-16">
            <Typewriter text={paragraph2} delay={30} startDelay={7500} className="text-lg" />
          </div>
          <div className="text-lg min-h-16">
            <Typewriter text={paragraph3} delay={30} startDelay={14500} className="text-lg" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-slide-in-right" style={{ animationDelay: "0.4s" }}>
          {cards.map((c) => (
            <Card key={c.title} className="transform transition-all hover:scale-[1.03] duration-300">
              <CardContent className="p-5">
                <h3 className="text-lg font-bold mb-3 flex items-center">
                  {c.icon}
                  {c.title}
                </h3>
                <p className="text-sm text-foreground/80">{c.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
