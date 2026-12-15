import type { IndustrialArticleData } from './industrial-pages';

const D = '2026-12-16';
const IMG = '/images/client-builds/';

/** Client prototype case studies. Facts only: add timelines, results or quotes once the client has confirmed them. */
export const clientBuildPages: IndustrialArticleData[] = [
  {
    slug: 'prototype-case-studies-bangalore',
    title: 'Prototype Case Studies: Real Client Builds from Our Bangalore Lab',
    seoTitle: 'Prototype Case Studies — Client Builds, Bangalore',
    description:
      'Real prototypes WEBUILDPRO built for clients: an app-controlled hotel lock (Tuch Trip, Dubai), a drone arm for coconut cutting (CADOpt Technologies) and a mobile-controlled gas system (Prime Toolings).',
    intro:
      'These are real prototypes we built for companies, shown with our own photos and video. They are an app-controlled hotel lock, a robotic arm made to work with an agricultural drone, and a gas control system run from a mobile phone.',
    whoFor:
      'Startups, product companies and manufacturers who want to see what we have built before they talk to us about their own prototype.',
    breadcrumb: 'Prototype Case Studies',
    serviceName: 'Prototype Development (Case Studies)',
    formService: 'End-to-end Prototype',
    datePublished: D,
    dateModified: D,
    readTime: '3 min read',
    tags: ['Case Study', 'Prototyping', 'IoT', 'Industrial Control', '3D Printing', 'Robotics', 'Bangalore'],
    images: [
      { src: `${IMG}app-controlled-hotel-lock-960.webp`, alt: 'App-controlled hotel lock prototype in a blue 3D-printed enclosure', caption: 'The lock unit (front) and the lamp control unit (back) in their 3D-printed enclosures.' },
      { src: `${IMG}app-controlled-lock-lamp-on-960.webp`, alt: 'Hotel lock prototype with the bolt out and the lamp switched on', caption: 'During testing: the bolt is out and the lamp is on.' },
      { src: `${IMG}drone-arm-coconut-cutting-960.webp`, alt: 'Servo-driven robotic arm for coconut cutting beside an agricultural drone', caption: 'The arm on the bench, next to the agricultural drone.' },
      { src: `${IMG}mobile-gas-control-system-960.webp`, alt: 'Mobile-controlled gas switching and nozzle pressure control system on the bench', caption: 'The gas control set-up on the bench. The laptop screen is blurred.' },
      { src: `${IMG}mobile-gas-control-team-960.webp`, alt: 'Three people with the gas control set-up, faces blurred for privacy', caption: 'With the set-up. Faces are blurred for privacy.' },
    ],
    content: `
## App-controlled hotel lock for Tuch Trip, Dubai

| Detail | |
| --- | --- |
| Client | Tuch Trip, Dubai |
| Use | Hotel rooms |
| What it does | Locks and unlocks, and switches a lamp on and off, from the client's app |
| What we built | 3D-printed enclosures, electronics and custom software |

[[image:0]]

Tuch Trip needed a prototype that let their own app control things inside a hotel room. We built two units: one drives the door lock, the other switches the lamp. Both respond to commands from the client's app.

We handled the whole prototype: the enclosures were 3D printed with mounting points, the electronics went inside, and custom software connected the hardware to their app.

[[image:1]]

[[lock-demo]]

## Drone arm for coconut cutting for CADOpt Technologies

| Detail | |
| --- | --- |
| Client | [CADOpt Technologies](https://www.cadopt.com/), Bengaluru |
| Use | Agriculture: coconut cutting |
| What it does | Positions a cutting tool from a drone to help cut coconuts |
| What we built | A multi-joint, servo-driven arm |

[[image:2]]

Coconuts grow high up, and climbing for them is slow and risky. For CADOpt Technologies we built an arm made to work with an agricultural drone, so the cutting can happen at the tree top.

The arm uses aluminium links with a servo at each joint, so it can fold, reach out and angle the tool.

## Mobile-controlled gas system for Prime Toolings

| Detail | |
| --- | --- |
| Client | [Prime Toolings](https://primetoolings.in/), Bengaluru |
| Use | Industrial gas control |
| What it does | Switches the gas and controls nozzle pressure from a mobile phone |
| What we built | The electronic control system |

[[image:3]]

Prime Toolings wanted to control a gas supply from a phone. We built the electronic system that switches the gas on and off and controls the pressure at the nozzle.

[[image:4]]

We keep the technical details of this build private.

## What these builds have in common

All three use electronics to control real hardware for a company. That is the kind of job our lab is set up for. Read how we work on [prototyping in Bangalore](/blog/prototyping-companies-in-bangalore), [electronics prototyping](/blog/electronics-prototyping-bangalore) and [mechanical prototyping and 3D printing](/blog/mechanical-prototyping-3d-printing-bangalore).

## Have something you want built?

WhatsApp **+91 95382 08573** with a sketch, a voice note or a spec. We sign an NDA before you share drawings if you need one.
    `.trim(),
    faqs: [
      { q: 'Does WEBUILDPRO build prototypes for companies outside India?', a: 'Yes. We built an app-controlled hotel lock prototype for Tuch Trip, a company in Dubai.' },
      { q: 'Can you connect a hardware prototype to our existing app?', a: 'Yes. For the Tuch Trip hotel lock we wrote custom software so the hardware could be controlled from the client’s own app.' },
      { q: 'Will you publish my prototype?', a: 'Not if it is covered by an NDA. We can sign one before you share any drawings or details.' },
    ],
    related: [
      { href: '/industrial', label: 'Industrial prototype development' },
      { href: '/blog/prototyping-companies-in-bangalore', label: 'Prototyping companies in Bangalore' },
      { href: '/blog/mechanical-prototyping-3d-printing-bangalore', label: 'Mechanical prototyping & 3D printing' },
      { href: '/blog/electronics-prototyping-bangalore', label: 'Electronics prototyping' },
      { href: '/blog/robotics-development-company-bangalore', label: 'Robotics development' },
      { href: '/blog/hardware-mvp-for-startups', label: 'Hardware MVP for startups' },
    ],
    extraSchema: [
      {
        '@type': 'VideoObject',
        name: 'App-controlled hotel lock prototype demo',
        description: 'Prototype built by WEBUILDPRO for Tuch Trip, Dubai: unlock, lamp on, lock, lamp off.',
        thumbnailUrl: `https://webuildpro.in${IMG}app-controlled-lock-demo-poster.webp`,
        contentUrl: 'https://webuildpro.in/videos/client-builds/app-controlled-lock-demo.mp4',
        uploadDate: '2026-12-16T00:00:00+05:30',
        duration: 'PT8S',
      },
    ],
  },
];
