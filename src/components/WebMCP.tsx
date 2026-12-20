'use client';

import { useEffect } from 'react';

/**
 * WebMCP: registers read-only tools with the browser's agent API (navigator.modelContext)
 * so a browsing AI agent can answer questions about WEBUILDPRO India without scraping the page.
 * It renders nothing, adds no layout work, and does nothing in browsers without WebMCP.
 * Every value below is already published on this site.
 */

type Json = Record<string, unknown>;

const DATA = {
  "business": {
    "name": "WEBUILDPRO India",
    "website": "https://webuildpro.in",
    "summary": "Engineering project, internship and industrial prototyping centre in Peenya, Bangalore. Builds final year, IEEE and mini projects, MATLAB/simulation projects, custom drones and industrial prototypes for engineering students and companies, designed, built and tested in its own lab and delivered online across India or offline in Bangalore.",
    "location": "81, 4th Cross, Thigalarapalya Main Rd, 2nd Stage, Kalika Nagar, Peenya, Bengaluru, Karnataka 560058, India.",
    "serviceArea": "Bangalore (in person) and pan-India (online delivery, hardware couriered).",
    "hours": "Monday to Saturday, 10:00 to 19:00 IST.",
    "contact": {
      "primary": "Call or WhatsApp +91 95382 08573.",
      "phone": "+91 95382 08573",
      "whatsapp": "https://wa.me/919538208573",
      "googleBusinessProfile": "https://g.co/kgs/zgjqv4M"
    },
    "llmsTxt": "https://webuildpro.in/llms.txt"
  },
  "services": [
    {
      "name": "Final Year Projects",
      "summary": "IEEE and non-IEEE final year projects for CSE, ECE, EEE, Mechanical and Civil/Mining: hardware, embedded, software and hybrid.",
      "url": "https://webuildpro.in/final-year-projects-bangalore"
    },
    {
      "name": "Mini Projects",
      "summary": "Ready-to-submit mini projects for 1st to 6th semester students, built and tested. From ₹3,500.",
      "url": "https://webuildpro.in/mini-projects"
    },
    {
      "name": "Engineering Internships",
      "summary": "Hands-on lab internships with a verifiable completion certificate earned on a real build.",
      "url": "https://webuildpro.in/internships"
    },
    {
      "name": "MATLAB and Simulation Projects",
      "summary": "IEEE-based MATLAB, Simulink, Proteus, LTspice, NS-3 and Vivado simulation projects with code, result graphs, report, PPT and viva support.",
      "url": "https://webuildpro.in/matlab-projects-bangalore"
    },
    {
      "name": "Research Paper Writing",
      "summary": "IEEE, Springer and Elsevier-format paper writing from the student's own project work. No guaranteed-acceptance claims.",
      "url": "https://webuildpro.in/research-paper-writing-bangalore"
    },
    {
      "name": "Industrial Prototyping",
      "summary": "Custom drones, IoT systems, PLC automation, robotics and AI-vision prototypes for companies and startups. NDA signed, IP transfers to the client.",
      "url": "https://webuildpro.in/industrial"
    },
    {
      "name": "Online / Remote Projects",
      "summary": "Pan-India delivery: hardware couriered, video walkthroughs, screen-share mentoring and milestone demo calls.",
      "url": "https://webuildpro.in/final-year-projects-bangalore"
    }
  ],
  "contact": {
    "primary": "Call or WhatsApp +91 95382 08573.",
    "phone": "+91 95382 08573",
    "whatsapp": "https://wa.me/919538208573",
    "googleBusinessProfile": "https://g.co/kgs/zgjqv4M",
    "contactPage": "https://webuildpro.in/contact",
    "hours": "Monday to Saturday, 10:00 to 19:00 IST."
  },
  "process": {
    "steps": [
      "Share your branch, topic and deadline on WhatsApp (+91 95382 08573) or the contact page.",
      "You receive a fixed price quote within 24 hours.",
      "You approve the price before any work begins.",
      "The project is built and tested in the Peenya lab, then delivered online (pan-India) or offline in Bangalore."
    ],
    "note": "Every project is quoted at a fixed price within 24 hours and approved before any work begins.",
    "contactPage": "https://webuildpro.in/contact"
  },
  "pages": [
    {
      "path": "/",
      "label": "Home"
    },
    {
      "path": "/final-year-projects-bangalore",
      "label": "Final year projects"
    },
    {
      "path": "/mini-projects",
      "label": "Mini projects"
    },
    {
      "path": "/internships",
      "label": "Internships"
    },
    {
      "path": "/matlab-projects-bangalore",
      "label": "MATLAB projects"
    },
    {
      "path": "/research-paper-writing-bangalore",
      "label": "Research paper writing"
    },
    {
      "path": "/industrial",
      "label": "Industrial prototyping"
    },
    {
      "path": "/faq",
      "label": "FAQ"
    },
    {
      "path": "/about",
      "label": "About"
    },
    {
      "path": "/contact",
      "label": "Contact"
    }
  ],
  "prices": {
    "note": "Price ranges published on webuildpro.in. They are indicative; the final price is a fixed quote confirmed before work starts.",
    "items": [
      {
        "name": "Mini projects (1st to 6th semester)",
        "range": "₹3,500 to ₹8,000"
      },
      {
        "name": "Final year: simple software (Python, web, basic ML)",
        "range": "₹4,000 to ₹8,000",
        "timeline": "2 to 3 weeks"
      },
      {
        "name": "Final year: basic hardware (Arduino/RPi, single sensor)",
        "range": "₹6,000 to ₹12,000",
        "timeline": "2 to 3 weeks"
      },
      {
        "name": "Final year: intermediate hardware (ESP32, wireless, IoT)",
        "range": "₹10,000 to ₹20,000",
        "timeline": "3 to 4 weeks"
      },
      {
        "name": "Final year: advanced hardware (custom PCB, FPGA, computer vision)",
        "range": "₹18,000 to ₹40,000",
        "timeline": "4 to 6 weeks"
      },
      {
        "name": "Drone and robotics projects",
        "range": "₹25,000 to ₹80,000+",
        "timeline": "5 to 8 weeks"
      }
    ]
  }
} as {
  business: Json;
  services: { name: string; summary: string; url: string }[];
  contact: Json;
  process: { steps: string[]; note: string };
  pages: { path: string; label: string }[];
  prices?: { note: string; items: { name: string; range: string; timeline?: string }[] };
};

const textResult = (data: unknown) => ({
  content: [{ type: 'text', text: typeof data === 'string' ? data : JSON.stringify(data, null, 2) }],
  structuredContent: typeof data === 'string' ? undefined : data,
});

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

const tools: any[] = [
  {
    name: 'get_business_info',
    title: 'About WEBUILDPRO India',
    description:
      'Get a short factual summary of WEBUILDPRO India: what it does, where it operates and how to reach it. Call this first when asked who the business is or whether it fits a need.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: READ_ONLY,
    execute: async () => textResult(DATA.business),
  },
  {
    name: 'list_services',
    title: 'List services',
    description:
      'List the services WEBUILDPRO India offers, each with a one-line summary and the page that describes it. Optionally filter by a keyword such as a service or topic name.',
    inputSchema: {
      type: 'object',
      properties: { query: { type: 'string', description: 'Optional keyword to filter services, for example "seo" or "drone".' } },
      additionalProperties: false,
    },
    annotations: READ_ONLY,
    execute: async (args: { query?: string } = {}) => {
      const q = (args.query || '').toLowerCase().trim();
      const items = DATA.services.filter((s) => !q || `${s.name} ${s.summary}`.toLowerCase().includes(q));
      return textResult({ count: items.length, services: items });
    },
  },
  {
    name: 'get_contact_options',
    title: 'Contact options',
    description:
      'Get the ways to contact WEBUILDPRO India (phone, messaging, email, contact page) and the hours it can be reached. Use this when a user wants to book, ask a question or request a quote.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: READ_ONLY,
    execute: async () => textResult(DATA.contact),
  },
  {
    name: 'get_quote_process',
    title: 'How to get a quote',
    description:
      'Explain how an enquiry works at WEBUILDPRO India: the steps from first contact to a confirmed price. Use this for "how do I get started" or "how does pricing work" questions.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: READ_ONLY,
    execute: async () => textResult(DATA.process),
  },
  ...(DATA.prices
    ? [
        {
          name: 'get_published_prices',
          title: 'Published prices',
          description:
            'Get the price ranges WEBUILDPRO India publishes on its website, by project type. These are indicative ranges; the final price is a fixed quote confirmed before work starts.',
          inputSchema: { type: 'object', properties: {}, additionalProperties: false },
          annotations: READ_ONLY,
          execute: async () => textResult(DATA.prices),
        },
      ]
    : []),
  {
    name: 'open_page',
    title: 'Open a page on this site',
    description:
      'Navigate the current browser tab to a page of this website, for example the contact page. This changes the page the user is looking at but does not submit or change any data.',
    inputSchema: {
      type: 'object',
      properties: {
        page: { type: 'string', enum: DATA.pages.map((p) => p.path), description: 'Site path to open.' },
      },
      required: ['page'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    execute: async (args: { page?: string } = {}) => {
      const page = DATA.pages.find((p) => p.path === args.page);
      if (!page) {
        return { isError: true, content: [{ type: 'text', text: `Unknown page. Allowed values: ${DATA.pages.map((p) => p.path).join(', ')}` }] };
      }
      window.location.assign(page.path);
      return textResult(`Opening ${page.label} (${page.path}).`);
    },
  },
];

export default function WebMCP() {
  useEffect(() => {
    const mc: any = (navigator as any).modelContext || (document as any).modelContext;
    if (!mc) return;
    const registered: string[] = [];
    try {
      if (typeof mc.registerTool === 'function') {
        for (const tool of tools) {
          try {
            mc.registerTool(tool);
            registered.push(tool.name);
          } catch {
            /* a tool may already be registered (fast refresh); ignore */
          }
        }
      } else if (typeof mc.provideContext === 'function') {
        mc.provideContext({ tools });
      }
    } catch {
      /* WebMCP is optional; never break the page */
    }
    return () => {
      try {
        if (typeof mc.unregisterTool === 'function') registered.forEach((n) => mc.unregisterTool(n));
      } catch {
        /* ignore */
      }
    };
  }, []);

  return null;
}
