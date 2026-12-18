import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { pcbDesigns, type PCB } from "@/data/portfolio";

const categoryLabel: Record<PCB["category"], string> = {
  robotics: "Robotics",
  iot: "IoT",
  power: "Power / Analog",
};

const tabs: { value: string; label: string; filter: (p: PCB) => boolean }[] = [
  { value: "all", label: "All PCBs", filter: () => true },
  { value: "robotics", label: "Robotics", filter: (p) => p.category === "robotics" },
  { value: "iot", label: "IoT & Power", filter: (p) => p.category !== "robotics" },
];

const PCBGallery = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-24 pb-16 container px-4 mx-auto">
        <div className="max-w-3xl mx-auto mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4">PCB Design Gallery</h1>
          <p className="text-lg text-foreground/80">
            Boards I have designed for robots, products and IoT devices, most of them laid out in KiCad and checked
            with automated ERC/DRC before going to the fab.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full mb-12">
          <div className="flex justify-center mb-8">
            <TabsList>
              {tabs.map((t) => (
                <TabsTrigger key={t.value} value={t.value}>
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {tabs.map((t) => (
            <TabsContent key={t.value} value={t.value} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {pcbDesigns.filter(t.filter).map((pcb) => (
                  <PCBCard key={pcb.id} pcb={pcb} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="text-center mt-16">
          <Button className="bg-[#053F5C] hover:bg-[#30A5FF] text-white" asChild>
            <a href="/#contact">Contact for Custom PCB Design</a>
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const PCBCard = ({ pcb }: { pcb: PCB }) => {
  return (
    <Card className="overflow-hidden border-border hover:border-[#30A5FF]/60 hover:shadow-lg transition-all animate-fade-up flex flex-col group">
      <div className="h-52 bg-[#0b1118] overflow-hidden flex items-center justify-center">
        <img
          src={pcb.image}
          alt={pcb.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl">{pcb.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-foreground/80">{pcb.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Badge variant="outline" className="bg-ocean/10 text-[#30A5FF]">
          {categoryLabel[pcb.category]}
        </Badge>
        <Button size="sm" className="bg-[#053F5C] hover:bg-[#30A5FF] text-white" asChild>
          <Link to={`/pcb-designs/${pcb.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PCBGallery;
