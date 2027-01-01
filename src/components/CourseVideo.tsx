'use client';
import React, { useEffect, useRef } from 'react';

const POSTER = '/images/courses/hands-on-course-session-poster.webp';
const SRC = '/videos/courses/hands-on-course-session.mp4';

/**
 * Silent course clip. Nothing but the small poster loads until the video scrolls into view;
 * it then plays muted. Visitors who prefer reduced motion or save data get the play button only.
 */
export default function CourseVideo() {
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
    <section className="mb-14" aria-labelledby="course-video">
      <h2 id="course-video" className="text-section-xl font-bold text-foreground mb-5">See how we teach and what students build</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
        <video
          ref={ref}
          controls
          muted
          loop
          playsInline
          preload="none"
          poster={POSTER}
          width={480}
          height={480}
          className="w-full aspect-square object-cover rounded border border-border bg-black"
          aria-label="WEBUILDPRO trainer explaining a bottle filling machine on a whiteboard, with clips of an online student's Arduino assignment, a student drone project and a college workshop. No sound."
        >
          <source src={SRC} type="video/mp4" />
        </video>
        <div className="text-sm text-muted-foreground leading-relaxed space-y-4">
          <p>
            <strong className="text-foreground">Logic first, then the build.</strong> Here our trainer works through a bottle filling machine step by step on the whiteboard, before any code is written.
          </p>
          <p>
            In between you see real student work: an Arduino assignment sent in by an online student, a program upload to a NodeMCU board, a student with his drone project, and students at our 5-day workshop at Coorg Institute of Technology.
          </p>
          <p className="text-xs">Silent video. Whiteboard parts play at 2x speed.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
        <figure className="m-0">
          <video
            controls
            playsInline
            preload="none"
            poster="/images/courses/instructor-real-time-system-demo-poster.webp"
            width={480}
            height={640}
            className="w-full aspect-[3/4] object-cover rounded border border-border bg-black"
            aria-label="WEBUILDPRO instructor demonstrating a real-time system with the hardware on the table. With sound."
          >
            <source src="/videos/courses/instructor-real-time-system-demo.mp4" type="video/mp4" />
          </video>
          <figcaption className="text-sm text-muted-foreground leading-relaxed mt-3">
            <strong className="text-foreground">Instructor demo.</strong> Showing how a real-time system works before students build one. Press play for sound.
          </figcaption>
        </figure>
        <figure className="m-0">
          <img
            src="/images/courses/student-plant-monitoring-circuit.webp"
            alt="Plant monitoring circuit built by an online student: Arduino Uno with soil moisture sensor, keypad, LCD, buzzer and motors"
            width={480}
            height={640}
            loading="lazy"
            decoding="async"
            className="w-full aspect-[3/4] object-cover rounded border border-border"
          />
          <figcaption className="text-sm text-muted-foreground leading-relaxed mt-3">
            <strong className="text-foreground">Built by an online student.</strong> After the lessons, the student designed this plant monitoring circuit on their own.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
