"use client";

import { useEffect, useState } from "react";
import { sitePath } from "./site-path";

const videoId = "NlKOKuraqH4";
const videoUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&controls=0&loop=1&playlist=${videoId}`;

export function MastheadVideo() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => setPlaying(!motion.matches);
    updatePlayback();
    motion.addEventListener("change", updatePlayback);
    return () => motion.removeEventListener("change", updatePlayback);
  }, []);

  return (
    <div className="masthead-photo">
      <div className="masthead-screen">
        <img src={sitePath("/assets/hero-southwest-florida.jpg")} alt="" fetchPriority="high" />
        {playing && (
          <iframe
            src={videoUrl}
            title="Aerial video of Southwest Florida"
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            tabIndex={-1}
          />
        )}
        <button
          type="button"
          className="masthead-video-toggle"
          aria-label={playing ? "Stop aerial video" : "Play aerial video"}
          data-state={playing ? "playing" : "stopped"}
          onClick={() => setPlaying(!playing)}
        />
      </div>
    </div>
  );
}
