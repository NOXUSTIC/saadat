import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Box } from "lucide-react";
import { Link } from "react-router-dom";
import { models, type Model } from "@/data/portfolio";

const ModelGallery = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-24 pb-16 container px-4 mx-auto">
        <div className="max-w-3xl mx-auto mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4">3D Model Gallery</h1>
          <p className="text-lg text-foreground/80">
            Robots I have modelled in CadQuery, Fusion 360 and SolidWorks. Open one to rotate and zoom it in your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {models.map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

const ModelCard = ({ model }: { model: Model }) => {
  return (
    <Card className="overflow-hidden border-border hover:border-[#30A5FF]/60 hover:shadow-lg transition-all animate-fade-up flex flex-col group">
      <div className="h-52 bg-[#0b1118] overflow-hidden flex items-center justify-center">
        <img
          src={model.image}
          alt={model.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <Box className="w-6 h-6 text-[#30A5FF]" />
          <CardTitle>{model.title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-foreground/80">{model.description}</p>
      </CardContent>
      <CardFooter>
        <Button size="sm" className="bg-[#053F5C] hover:bg-[#30A5FF] text-white" asChild>
          <Link to={`/3d-models/${model.id}`}>Open in 3D</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ModelGallery;
