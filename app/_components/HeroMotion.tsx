"use client";

import { useEffect, useRef, useState } from "react";
import { homeImages } from "../site-data";

export function HeroMotion() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const followPreference = () => setReduced(motion.matches);
    followPreference();
    motion.addEventListener("change", followPreference);
    return () => motion.removeEventListener("change", followPreference);
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    // Read the preference directly on first mount, before the state update above.
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.pause();
    } else {
      element.muted = true;
      void element.play().catch(() => {});
    }
    return () => element.pause();
  }, [paused, reduced]);

  const toggleMotion = () => {
    const element = video.current;
    if (!element || reduced) return;
    if (element.paused) {
      setPaused(false);
      // Keep this call inside the visitor's gesture: it can also recover from
      // a browser refusing the initial autoplay request.
      element.muted = true;
      void element.play().catch(() => setPlaying(false));
    } else {
      setPaused(true);
      element.pause();
    }
  };

  return (
    <div className="home-motion-surface" role="switch" tabIndex={reduced ? -1 : 0}
      aria-label="Moving landscape background" aria-checked={playing && !reduced}
      aria-describedby="home-motion-help" aria-disabled={reduced}
      onClick={toggleMotion}
      onKeyDown={event => {
        if (!reduced && (event.key === " " || event.key === "Enter")) {
          event.preventDefault();
          toggleMotion();
        }
      }}>
      <span id="home-motion-help" className="visually-hidden">Select the background, or press Space or Enter here, to stop or resume its movement.</span>
    <video ref={video} id="home-landscape" className={playing ? "home-stage-video is-playing" : "home-stage-video"}
      muted loop playsInline preload="metadata" poster={homeImages.hero.src} aria-hidden="true" tabIndex={-1}
      onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}>
      <source src={homeImages.heroVideo.src} type="video/mp4" />
    </video>
    </div>
  );
}
