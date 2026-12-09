"use client";

import { useEffect, useRef, useState } from "react";
import { sitePath } from "./site-path";

export function MastheadVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!motion.matches) void video.play().catch(() => {});

    const pauseForReducedMotion = () => {
      if (motion.matches) video.pause();
    };
    motion.addEventListener("change", pauseForReducedMotion);
    return () => motion.removeEventListener("change", pauseForReducedMotion);
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  }

  function toggleSound() {
    const video = videoRef.current;
    if (video) video.muted = !video.muted;
  }

  return (
    <div className="masthead-photo">
      <div className="masthead-screen">
        <video
          ref={videoRef}
          src={sitePath("/assets/goldcrest-homepage.mp4")}
          poster={sitePath("/assets/goldcrest-homepage.jpg")}
          aria-label="Property tour of 24970 Goldcrest Drive"
          preload="none"
          playsInline
          loop
          muted={muted}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
        />
        <div className="masthead-video-controls" role="group" aria-label="Property tour controls">
          <button type="button" onClick={togglePlayback} aria-label={playing ? "Pause property video" : "Play property video"}>
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={toggleSound} aria-label={muted ? "Unmute property video" : "Mute property video"}>
            {muted ? "Unmute" : "Mute"}
          </button>
        </div>
      </div>
    </div>
  );
}
