import React from 'react';
import AutoPlayVideo from '@/components/AutoPlayVideo';
import { courseMedia, MAIN_VIDEO, mediaFor, type CourseMedia } from '@/lib/data/course-media';

const IMG = '/images/courses/';
const VID = '/videos/courses/';
const BOX = 'w-full aspect-[3/4] object-cover rounded border border-border';

/**
 * Real teaching and student work. Speed: cards load nothing but the page markup until a visitor
 * scrolls near them (images are lazy) and card videos download only when play is pressed.
 */
export default function CourseVideo({ page }: { page: string }) {
  const items: CourseMedia[] = (mediaFor[page] ?? mediaFor.hub).map((key) => courseMedia[key]);
  return (
    <section className="mb-14" aria-labelledby="course-video">
      <h2 id="course-video" className="text-section-xl font-bold text-foreground mb-5">See how we teach and what students build</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
        <AutoPlayVideo
          src={`${VID}${MAIN_VIDEO.file}.mp4`}
          poster={`${IMG}${MAIN_VIDEO.poster}.webp`}
          label="WEBUILDPRO trainer explaining a bottle filling machine on a whiteboard, with clips of students coding, uploading programs and showing projects. No sound."
        />
        <div className="text-sm text-muted-foreground leading-relaxed space-y-4">
          <p>
            <strong className="text-foreground">Logic first, then the build.</strong> Here our trainer works through a bottle filling machine step by step on the whiteboard, before any code is written.
          </p>
          <p>
            In between you see real student work: students coding hands-on at the bench, an Arduino assignment from an online student, a program upload to a NodeMCU board, a drone project, and our 5-day workshop at Coorg Institute of Technology.
          </p>
          <p className="text-xs">Silent video. Whiteboard parts play at 2x speed.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
        {items.map((m) => (
          <figure key={m.file} className="m-0">
            {m.video ? (
              <video controls playsInline muted={!m.video.sound} loop={!m.video.sound} preload="none" poster={`${IMG}${m.file}-poster.webp`} width={432} height={576} aria-label={m.alt} className={`${BOX} bg-black`}>
                <source src={`${VID}${m.file}.mp4`} type="video/mp4" />
              </video>
            ) : (
              <img src={`${IMG}${m.file}.webp`} alt={m.alt} width={480} height={640} loading="lazy" decoding="async" className={BOX} />
            )}
            <figcaption className="text-sm text-muted-foreground leading-relaxed mt-3">
              <strong className="text-foreground block mb-1">{m.title}</strong>
              {m.text}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
