'use client';
import React, { useEffect, useRef } from 'react';

/**
 * Silent clip that downloads and plays only once it is half visible. Visitors who prefer reduced
 * motion or save data get the poster and a play button instead.
 */
export default function AutoPlayVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={ref} controls muted loop playsInline preload="none" poster={poster} width={420} height={420} aria-label={label}
      className="w-full aspect-square object-cover rounded border border-border bg-black">
      <source src={src} type="video/mp4" />
    </video>
  );
}
