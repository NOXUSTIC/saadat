import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { pcbDesigns } from "@/data/portfolio";
import VideoBlock from "@/components/VideoBlock";

const PCBDetail = () => {
  const { id } = useParams();
  const pcb = pcbDesigns.find((p) => p.id === id);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-24 pb-16 container px-4 mx-auto">
        <div className="mb-8">
          <Link to="/pcb-designs">
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Back to Gallery
            </Button>
          </Link>
        </div>

        {!pcb ? (
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">PCB design not found</h1>
            <p className="text-foreground/70">The requested design could not be found.</p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-3">{pcb.title}</h1>
            <p className="mb-8 text-foreground/80">{pcb.description}</p>

            <div className="mb-8 bg-card p-4 md:p-6 rounded-lg border border-border space-y-4">
              {[pcb.image, ...(pcb.gallery ?? [])].map((src) => (
                <img key={src} src={src} alt={pcb.title} className="w-full max-w-3xl mx-auto rounded-lg shadow-lg" />
              ))}
            </div>

            {pcb.video && (
              <div className="mb-8">
                <VideoBlock video={pcb.video} />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {pcb.specs.length > 0 && (
                <div className="md:col-span-2 bg-card p-6 rounded-lg border border-border">
                  <h2 className="text-xl font-semibold mb-4">Specs</h2>
                  <dl className="space-y-3">
                    {pcb.specs.map((s) => (
                      <div key={s.label}>
                        <dt className="text-xs uppercase tracking-wide text-[#30A5FF]">{s.label}</dt>
                        <dd className="text-foreground/90">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              <div className={`${pcb.specs.length > 0 ? "md:col-span-3" : "md:col-span-5"} bg-card p-6 rounded-lg border border-border`}>
                <h2 className="text-xl font-semibold mb-4">About This Design</h2>
                <p className="mb-6">{pcb.details}</p>
                {pcb.links && (
                  <div className="flex flex-wrap gap-3">
                    {pcb.links.map((l) => (
                      <Button key={l.url} variant="outline" size="sm" asChild>
                        {l.url.startsWith("/") ? (
                          <Link to={l.url}>{l.label}</Link>
                        ) : (
                          <a href={l.url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            {l.label}
                          </a>
                        )}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default PCBDetail;
