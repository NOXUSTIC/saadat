import React from "react";
import type { Video } from "@/data/portfolio";

const VideoBlock = ({ video }: { video: Video }) => (
  <div className="bg-card p-4 md:p-6 rounded-lg border border-border">
    <h2 className="text-2xl font-semibold mb-4">{video.title}</h2>
    <video
      className="w-full rounded-lg bg-black"
      src={video.src}
      poster={video.poster}
      controls
      playsInline
      preload="metadata"
    />
    {video.caption && <p className="mt-3 text-sm text-foreground/70">{video.caption}</p>}
  </div>
);

export default VideoBlock;
