import React from 'react';
import Link from 'next/link';

/**
 * Proof block for the workshop / college-lab pages: real photos and clips from the 5-day IoT workshop
 * at Coorg Institute of Technology (September 2026). Pure server markup, no client JS.
 * Speed: photos are 11–36 KB WebP with srcset + lazy loading; videos are 0.2–0.5 MB H.264 with
 * preload="none", so nothing but the small poster image downloads until a visitor presses play.
 */

const IMG = '/images/workshops/cit-iot-workshop-';
const VID = '/videos/workshops/cit-iot-workshop-';
export const CASE_STUDY_HREF = '/blog/iot-workshop-coorg-institute-of-technology';

const photos = [
  { id: 'teaching-iot-lab', alt: 'WEBUILDPRO engineer teaching a hands-on IoT workshop at Coorg Institute of Technology' },
  { id: 'one-on-one-help', alt: 'Trainer helping a student team set up their IoT project during the CIT workshop' },
  { id: 'students-building', alt: 'Engineering students at Coorg Institute of Technology building IoT projects' },
  { id: 'creating-iot-template', alt: 'Students creating an IoT cloud template in the Blynk console during the workshop' },
  { id: 'student-teams', alt: 'Student teams working through an IoT exercise with the trainer at CIT' },
  { id: 'blynk-iot-cloud-setup', alt: 'Live demo of IoT cloud account setup on the projector during the workshop' },
];

const videos = [
  { id: 'hardware-build-1', label: 'Students’ IoT hardware builds' },
  { id: 'hardware-build-2', label: 'Working IoT circuits from the workshop' },
  { id: 'live-session', label: 'Live hands-on session' },
  { id: 'mentoring', label: 'One-on-one mentoring at the benches' },
  { id: 'students-coding', label: 'Students coding and connecting to the cloud' },
];

function Photo({ id, alt, eager = false }: { id: string; alt: string; eager?: boolean }) {
  return (
    <img
      src={`${IMG}${id}-480.webp`}
      srcSet={`${IMG}${id}-480.webp 480w, ${IMG}${id}-960.webp 960w`}
      sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
      alt={alt}
      width={480}
      height={360}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className="w-full aspect-[4/3] object-cover rounded border border-border bg-secondary"
    />
  );
}

function Clip({ id, label }: { id: string; label: string }) {
  return (
    <figure className="m-0">
      <video
        controls
        muted
        playsInline
        preload="none"
        poster={`${IMG}${id}-poster.webp`}
        width={480}
        height={854}
        className="w-full aspect-[9/16] max-h-[420px] object-cover rounded border border-border bg-black"
        aria-label={label}
      >
        <source src={`${VID}${id}.mp4`} type="video/mp4" />
      </video>
      <figcaption className="text-xs text-muted-foreground mt-1">{label}</figcaption>
    </figure>
  );
}

/** skip = image paths already shown in the article body, so no photo appears twice on a page. */
export default function WorkshopProof({ variant, skip = [] }: { variant: 'full' | 'compact'; skip?: string[] }) {
  const shown = photos.filter((p) => !skip.some((src) => src.startsWith(`${IMG}${p.id}-`)));
  if (variant === 'compact') {
    return (
      <section aria-labelledby="ws-proof" className="mt-12 rounded border border-primary/30 bg-primary/5 p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">Proof, not promises</p>
        <h2 id="ws-proof" className="text-lg font-bold text-foreground mb-2">
          Recent: 5-day hands-on IoT workshop at Coorg Institute of Technology (September 2026)
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Our engineers ran a 5-day hands-on IoT workshop at Coorg Institute of Technology, where students built 5+ working IoT
          projects — wiring the hardware, coding it and connecting it to a live cloud dashboard.{' '}
          <Link href={CASE_STUDY_HREF} className="text-accent underline">See the photos, videos and what students built</Link>.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {shown.slice(0, 3).map((p) => <Photo key={p.id} {...p} />)}
          <Clip {...videos[0]} />
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby="ws-proof" className="mt-12">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">Proof, not promises</p>
      <h2 id="ws-proof" className="text-xl font-bold text-foreground mb-3">
        Case study: 5-day hands-on IoT workshop at Coorg Institute of Technology (September 2026)
      </h2>
      <p className="text-muted-foreground leading-relaxed mb-5">
        In September 2026 WEBUILDPRO ran a 5-day hands-on IoT workshop at Coorg Institute of Technology (CIT). Students worked
        in teams in the college lab, built 5+ hands-on IoT projects on real hardware, and connected them to a live IoT cloud
        dashboard — with our engineers guiding every bench. These are unedited photos and clips from the workshop.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        {shown.map((p) => <Photo key={p.id} {...p} />)}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {videos.map((v) => <Clip key={v.id} {...v} />)}
      </div>
    </section>
  );
}
