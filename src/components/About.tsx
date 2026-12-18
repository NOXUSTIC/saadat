import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Cpu, CircuitBoard, Cog, Rocket } from "lucide-react";
import Typewriter from "./Typewriter";
import { stats, education } from "@/data/portfolio";

const paragraph1 =
  "I'm Saadat S. Rahman, Technical Lead at BOT Engineers in Dhaka. I take robotics hardware from a blank page to a product on the shelf: schematic capture, multi-layer PCB layout, firmware, mechanical design and system integration.";

const paragraph2 =
  "Most of my boards are now generated and checked by code. I script KiCad with Python, simulate circuits in SPICE before ordering, and test firmware in software-in-the-loop against a simulated robot before it ever touches hardware.";

const paragraph3 =
  "Right now I'm building a RoboTracer for the All Japan Micromouse Contest around an STM32H7, and growing BOT Engineers' line of sensor and drive modules for robot builders.";

const cards = [
  {
    icon: <CircuitBoard className="w-6 h-6 mr-2 text-[#30A5FF]" />,
    title: "Hardware first",
    text: "2- to 6-layer PCBs, power stages, motor drivers and sensor arrays, built to pass ERC/DRC and to be ordered from JLC or PCBWay without surprises.",
  },
  {
    icon: <Cpu className="w-6 h-6 mr-2 text-[#30A5FF]" />,
    title: "Firmware that's tested",
    text: "STM32, ESP32 and AVR firmware, from bare-metal CMSIS to Arduino libraries other builders use, verified in simulation before it runs on the robot.",
  },
  {
    icon: <Cog className="w-6 h-6 mr-2 text-[#30A5FF]" />,
    title: "Mechanics in code",
    text: "Parametric CadQuery and Fusion 360 models with interference checks, 3D printed on a Bambu P2S or laser-cut.",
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
