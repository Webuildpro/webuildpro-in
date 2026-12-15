import React from 'react';
import Link from 'next/link';

/**
 * Real client prototypes. Server markup only, no client JS.
 * Speed: photos are small WebP with srcset + lazy loading; the demo clip is ~0.2 MB with preload="none",
 * so a page visit never downloads video unless the visitor presses play.
 * Use only on pages where the build is relevant; details live on CLIENT_BUILDS_HREF.
 */
export const CLIENT_BUILDS_HREF = '/blog/prototype-case-studies-bangalore';
const IMG = '/images/client-builds/';

const builds = {
  lock: {
    title: 'App-controlled hotel lock',
    client: 'Tuch Trip, Dubai',
    href: undefined as string | undefined,
    img: 'app-controlled-hotel-lock',
    alt: 'App-controlled hotel lock prototype in a blue 3D-printed enclosure, built by WEBUILDPRO for Tuch Trip, Dubai',
    text: 'A hotel-room prototype that locks and unlocks, and switches the room lamp on and off, from the client’s own app. We made the 3D-printed enclosures, the electronics and the custom software that connects to their app.',
  },
  arm: {
    title: 'Drone arm for coconut cutting',
    client: 'CADOpt Technologies, Bengaluru',
    href: 'https://www.cadopt.com/' as string | undefined,
    img: 'drone-arm-coconut-cutting',
    alt: 'Servo-driven robotic arm for coconut cutting beside an agricultural drone, built by WEBUILDPRO for CADOpt Technologies',
    text: 'A multi-joint, servo-driven arm on aluminium links, made to work with an agricultural drone and help cut coconuts.',
  },
  gas: {
    title: 'Mobile-controlled gas system',
    client: 'Prime Toolings, Bengaluru',
    href: 'https://primetoolings.in/' as string | undefined,
    img: 'mobile-gas-control-system',
    alt: 'Mobile-controlled gas switching and nozzle pressure control system on the bench, built by WEBUILDPRO for Prime Toolings, Bengaluru',
    text: 'An electronic system that switches the gas supply and controls the pressure at the nozzle from a mobile phone.',
  },
};
export type BuildId = keyof typeof builds;

function Photo({ img, alt }: { img: string; alt: string }) {
  return (
    <img
      src={`${IMG}${img}-480.webp`}
      srcSet={`${IMG}${img}-480.webp 480w, ${IMG}${img}-960.webp 960w`}
      sizes="(min-width: 1024px) 420px, (min-width: 640px) 45vw, 92vw"
      alt={alt}
      width={480}
      height={360}
      loading="lazy"
      fetchPriority="low"
      decoding="async"
      className="w-full aspect-[4/3] object-cover bg-secondary"
    />
  );
}

export function LockDemo() {
  return (
    <figure className="m-0 my-6 max-w-sm">
      <video
        controls
        muted
        playsInline
        preload="none"
        poster={`${IMG}app-controlled-lock-demo-poster.webp`}
        width={576}
        height={720}
        className="w-full aspect-[4/5] object-cover rounded border border-border bg-black"
        aria-label="App-controlled hotel lock prototype working: unlock, lamp on, lock, lamp off"
      >
        <source src="/videos/client-builds/app-controlled-lock-demo.mp4" type="video/mp4" />
      </video>
      <figcaption className="text-xs text-muted-foreground mt-2">8-second demo: unlock, lamp on, lock, lamp off.</figcaption>
    </figure>
  );
}

export default function ClientBuilds({ ids = ['lock', 'arm', 'gas'], className = 'mb-12', link = true }: { ids?: BuildId[]; className?: string; link?: boolean }) {
  return (
    <section aria-labelledby="client-builds" className={className}>
      <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">Built by us, for real clients</p>
      <h2 id="client-builds" className="text-xl font-bold text-foreground mb-4">{ids.length > 1 ? 'Some of our prominent works' : 'From our previous works'}</h2>
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${ids.length > 2 ? 'lg:grid-cols-3' : ''}`}>
        {ids.map((id) => {
          const b = builds[id];
          return (
            <article key={id} className="bg-card border border-border rounded overflow-hidden">
              <Photo img={b.img} alt={b.alt} />
              <div className="p-4">
                <h3 className="font-bold text-foreground text-sm mb-1">{b.title}</h3>
                <p className="text-xs text-accent mb-2">
                  For {b.href ? <a href={b.href} target="_blank" rel="noopener" className="underline">{b.client}</a> : b.client}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.text}</p>
              </div>
            </article>
          );
        })}
      </div>
      {link && <p className="mt-4 text-sm"><Link href={CLIENT_BUILDS_HREF} className="text-accent underline">See the case studies and the working demo</Link></p>}
    </section>
  );
}
