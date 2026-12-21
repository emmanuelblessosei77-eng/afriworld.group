"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";

export function WatchHighlightsVideo() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="watch-highlights-video">
      <video
        className="highlights-video"
        src="/videos/gatag-business-story.mp4"
        autoPlay={!reduceMotion}
        muted
        loop
        controls
        playsInline
        preload={reduceMotion ? "auto" : "metadata"}
        aria-label="GATAG business highlights video"
      />
      <div className="highlights-video-brand">
        <Image
          src="/images/gatag-brand-banner.jpg"
          alt="GATAG — Connecting the World Through Trade and Investment"
          width={640}
          height={200}
        />
      </div>
    </div>
  );
}
