import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ModelViewer from "@/components/ModelViewer";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { models } from "@/data/portfolio";
import VideoBlock from "@/components/VideoBlock";

const ModelDetail = () => {
  const { id } = useParams();
  const model = models.find((m) => m.id === id);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-24 pb-16 container px-4 mx-auto">
        <div className="mb-8">
          <Link to="/3d-models">
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Back to Gallery
            </Button>
          </Link>
        </div>

        {!model ? (
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">3D model not found</h1>
            <p className="text-foreground/70">The requested model could not be found.</p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6">{model.title}</h1>
            <p className="mb-8 text-foreground/80">Drag to rotate, scroll to zoom.</p>

            <ModelViewer modelPath={model.path} title={model.title} rotation={model.rotation} fit={model.fit} />

            {model.video && (
              <div className="mt-8">
                <VideoBlock video={model.video} />
              </div>
            )}

            <div className="mt-8 bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-semibold mb-4">About This Model</h2>
              <p className="mb-4">{model.description}</p>
              <p>{model.details}</p>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default ModelDetail;
