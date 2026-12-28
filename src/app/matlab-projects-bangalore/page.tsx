import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import EnquireLink from '@/components/EnquireLink';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import JsonLdScript from '@/components/JsonLdScript';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';
import LazyPageExtras from '@/components/LazyPageExtras';
import CircuitDivider from '@/components/CircuitDivider';
import Icon from '@/components/ui/AppIcon';
import { faqSchema, serviceSchema } from '@/lib/jsonld';

const Footer = dynamic(() => import('@/components/Footer'), { ssr: true });

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://webuildpro.in';
const PATH = '/matlab-projects-bangalore';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: 'MATLAB Simulation Projects in Bangalore',
  description:
    'MATLAB simulation projects in Bangalore for ECE, EEE, CSE, MCA and MTech — IEEE base paper, Simulink code, results, report and viva support. Online across India.',
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: {
    url: `${BASE_URL}${PATH}`,
    title: 'MATLAB & Simulink Projects in Bangalore | WEBUILDPRO',
    description:
      'IEEE-based MATLAB, Simulink, Proteus and NS-3 simulation projects for BE, BTech, MCA and MTech — code, graphs, report, PPT and viva support.',
    images: [{ url: '/assets/images/og-webuildpro.jpg', width: 1200, height: 630, alt: 'MATLAB projects in Bangalore — WEBUILDPRO' }],
  },
};

const domains = [
  { title: 'Power Electronics & Drives', body: 'Converters, inverters, multilevel inverters, BLDC/PMSM/induction motor control in Simulink and Simscape Electrical.', href: '/blog/matlab-projects-for-eee' },
  { title: 'Electric Vehicles', body: 'Battery SOC/SOH estimation, BMS, regenerative braking, EV chargers and V2G.', href: '/blog/matlab-simulink-electric-vehicle-projects' },
  { title: 'Renewable Energy & Microgrids', body: 'Solar MPPT, partial shading, wind PMSG/DFIG, hybrid microgrids and storage.', href: '/blog/renewable-energy-matlab-simulink-projects' },
  { title: 'Communication & 5G', body: 'OFDM, MIMO, NOMA, RIS, channel estimation, coding, radar and beamforming.', href: '/blog/matlab-projects-for-ece' },
  { title: 'Image Processing & AI', body: 'Medical imaging, leaf disease, number plates, face recognition and CNNs.', href: '/blog/matlab-image-processing-projects' },
  { title: 'Control Systems & Robotics', body: 'PID, LQR, MPC, fuzzy and sliding mode control, drones and robotic arms.', href: '/blog/control-system-projects-using-matlab' },
  { title: 'MCA / CSE Algorithms', body: 'Machine learning, cryptography, steganography, WSN and cloud scheduling.', href: '/blog/matlab-projects-for-mca-cse' },
  { title: 'Other Simulators', body: 'Proteus, LTspice, Multisim, PSIM, Packet Tracer, NS-3 and Vivado VLSI.', href: '/blog/electronics-circuit-simulation-projects' },
];

const audiences = [
  { title: 'BE / BTech final year', body: 'IEEE-based simulation project with your own improvement, report, PPT and viva walkthrough.' },
  { title: 'Mini projects (3rd–6th sem)', body: 'Simple, clean MATLAB and Simulink projects from ₹3,500, delivered in about a week.', href: '/blog/matlab-mini-projects' },
  { title: 'MTech / ME', body: 'Base paper reproduction, novelty, comparison, thesis and paper writing — phase by phase.', href: '/blog/matlab-projects-for-mtech' },
  { title: 'MCA / BCA / BSc', body: 'Algorithm-heavy ML, vision and security projects with a GUI and clear explanation.', href: '/blog/matlab-projects-for-mca-cse' },
];

const deliverables = [
  'Commented MATLAB code (.m) and Simulink models (.slx) matched to your MATLAB version',
  'Result graphs, waveforms and comparison tables ready for your report',
  'Block diagram, flowchart and algorithm explanation',
  'IEEE base paper selection and reproduction (final year and MTech)',
  'Project report in your college or university format, plus review PPT',
  'Live screen-share setup, code walkthrough and viva preparation',
  'Optional hardware prototype from our Peenya lab',
  'Optional research paper writing in IEEE / Springer / Elsevier format',
];

const steps = [
  { title: 'Share your requirement', body: 'Branch, semester, topic or area of interest, MATLAB version, deadline and any base paper from your guide.' },
  { title: 'Get topic + fixed quote', body: 'We shortlist topics, confirm scope and toolboxes, and send a fixed quote within 24 hours.' },
  { title: 'Build in phases', body: 'Simulation milestones mapped to your review dates, with progress shown at each stage.' },
  { title: 'Deliver and explain', body: 'Code, results, report and PPT handed over with a walkthrough until you can explain every graph.' },
];

const faqs = [
  { q: 'Do you do MATLAB projects in Bangalore?', a: 'Yes. WEBUILDPRO builds MATLAB, Simulink and other simulation projects from Peenya, Bangalore for ECE, EEE, CSE, MCA, Mechanical and MTech students, delivered in person or fully online across India.' },
  { q: 'How much does a MATLAB project cost?', a: 'Mini simulation projects start from ₹3,500. Final year and MTech projects are quoted on scope — objectives, IEEE base paper reproduction, hardware and paper writing. Simulation projects usually cost less than hardware projects. You get a fixed quote within 24 hours.' },
  { q: 'Will the MATLAB code run on my laptop?', a: 'Yes. Tell us your MATLAB version and toolboxes and we build the model to match. We set it up with you on a screen-share so it runs before your review.' },
  { q: 'Do you provide IEEE base papers for MATLAB projects?', a: 'Yes. We help you choose a recent IEEE paper, reproduce its results and add an improvement so the project has its own contribution.' },
  { q: 'Can you write a research paper from my MATLAB project?', a: 'Yes. Our research paper writing service turns your simulation results into an IEEE, Springer or Elsevier-format paper and helps you choose a genuine conference or journal.' },
  { q: 'How long does a MATLAB project take?', a: 'Mini projects take about a week. Final year simulation projects take 2 to 4 weeks, and MTech projects 2 to 4 months including thesis and paper.' },
];

const wa = (msg: string) => `https://wa.me/919538208573?text=${encodeURIComponent(msg)}`;
const WA_TEMPLATE = `Hi WEBUILDPRO, I need a MATLAB / simulation project.
Name:
Degree & branch (BE ECE / MTech EEE / MCA...):
Semester & college:
Topic or area of interest:
Base paper from guide (yes/no):
MATLAB version:
Need hardware too (yes/no):
Need research paper (yes/no):
Deadline / first review date:`;

export default function MatlabProjectsPage() {
  return (
    <>
      <JsonLdScript
        nodes={[
          serviceSchema({
            name: 'MATLAB & Simulink Simulation Projects',
            description: 'IEEE-based MATLAB, Simulink and circuit simulation projects for BE, BTech, MCA and MTech students in Bangalore and across India.',
            path: PATH,
            serviceType: 'MATLAB simulation project development',
            audience: 'Engineering, MCA and MTech students',
          }),
          faqSchema(faqs),
        ]}
      />
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }, { name: 'MATLAB Projects in Bangalore', url: PATH }]} />
      <Header />
      <main id="main-content" className="pb-[calc(64px+env(safe-area-inset-bottom))] lg:pb-0">
        <section className="relative pt-24 pb-16 bg-background blueprint-grid" aria-labelledby="matlab-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-xs text-muted-foreground">
                <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
                <li aria-hidden="true"><Icon name="ChevronRightIcon" size={12} /></li>
                <li className="text-foreground font-medium" aria-current="page">MATLAB Projects</li>
              </ol>
            </nav>
            <span className="micro-label block mb-3">// MATLAB · SIMULINK · SIMULATION</span>
            <h1 id="matlab-heading" className="text-hero-lg font-bold text-foreground mb-4">
              MATLAB &amp; Simulink Projects in Bangalore
            </h1>
            <p className="text-muted-foreground text-base max-w-3xl mb-8 leading-relaxed">
              IEEE-based MATLAB and Simulink simulation projects for ECE, EEE, CSE, MCA, Mechanical and MTech students. WEBUILDPRO&apos;s engineers in Peenya, Bengaluru build the model, generate the results and explain every graph — with code, report, PPT and viva support. Need hardware or a published paper too? We do both under one roof. Delivered online across India or at our lab.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="chip-cyan">MATLAB &amp; Simulink</span>
              <span className="chip-cyan">IEEE Base Papers</span>
              <span className="chip-cyan">BE · MCA · MTech</span>
              <span className="chip-cyan">Mini from ₹3,500</span>
              <span className="chip-cyan">Online Pan-India</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={wa(WA_TEMPLATE)} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold">
                <Icon name="ChatBubbleLeftRightIcon" size={16} />
                WhatsApp Your Requirement
              </a>
              <EnquireLink project="MATLAB simulation project" className="btn-ghost inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-medium">
                <Icon name="DocumentTextIcon" size={16} />
                Get a Free Quote
              </EnquireLink>
            </div>
          </div>
        </section>

        <CircuitDivider />

        <section className="py-16 bg-background" aria-labelledby="domains-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <span className="micro-label block mb-3">// SIMULATION DOMAINS</span>
            <h2 id="domains-heading" className="text-section-xl font-bold text-foreground mb-10">
              200+ simulation topics across eight domains.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {domains.map((d) => (
                <Link key={d.href} href={d.href} className="bg-card border border-border rounded p-5 flex flex-col card-glow hover:border-primary/40 transition-colors">
                  <h3 className="font-semibold text-foreground text-sm mb-2">{d.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{d.body}</p>
                  <span className="text-accent text-xs font-semibold inline-flex items-center gap-1">
                    See project ideas <Icon name="ArrowRightIcon" size={12} />
                  </span>
                </Link>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-8">
              Start with the full index: <Link href="/blog/matlab-projects-for-engineering-students" className="text-accent underline">60+ MATLAB projects for engineering students</Link>.
            </p>
          </div>
        </section>

        <CircuitDivider />

        <section className="py-16 bg-secondary" aria-labelledby="who-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <span className="micro-label block mb-3">// WHO WE BUILD FOR</span>
            <h2 id="who-heading" className="text-section-xl font-bold text-foreground mb-10">From mini projects to MTech theses.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {audiences.map((a) => (
                <div key={a.title} className="bg-card border border-border rounded p-5">
                  <h3 className="font-semibold text-foreground text-sm mb-2">{a.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">{a.body}</p>
                  {a.href && (
                    <Link href={a.href} className="text-accent text-xs font-semibold inline-flex items-center gap-1">
                      Ideas <Icon name="ArrowRightIcon" size={12} />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <CircuitDivider />

        <section className="py-16 bg-background" aria-labelledby="deliver-heading">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <span className="micro-label block mb-3">// WHAT YOU GET</span>
            <h2 id="deliver-heading" className="text-section-xl font-bold text-foreground mb-8">Everything you need to submit and defend.</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Icon name="CheckCircleIcon" size={16} className="text-primary flex-shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CircuitDivider />

        <section className="py-16 bg-secondary" aria-labelledby="process-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <span className="micro-label block mb-3">// HOW IT WORKS</span>
            <h2 id="process-heading" className="text-section-xl font-bold text-foreground mb-10">Four steps. Fixed price. No surprises.</h2>
            <ol className="grid grid-cols-1 md:grid-cols-4 gap-5">
              {steps.map((s, i) => (
                <li key={s.title} className="bg-card border border-border rounded p-5">
                  <span className="font-mono text-primary text-xs">STEP 0{i + 1}</span>
                  <h3 className="font-semibold text-foreground text-sm mt-2 mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CircuitDivider />

        <section className="py-14 bg-background" aria-labelledby="paper-band-heading">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="border border-primary/40 rounded p-8 bg-primary/5 text-center">
              <Icon name="DocumentTextIcon" size={32} className="text-primary mx-auto mb-4" />
              <h2 id="paper-band-heading" className="text-section-xl font-bold text-foreground mb-3">Need a research paper from your simulation?</h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-6 max-w-2xl mx-auto">
                Our research paper writing team turns your MATLAB results into an IEEE, Springer or Elsevier-format paper — literature survey, figures, references and formatting — and helps you pick a genuine conference or journal.
              </p>
              <Link href="/research-paper-writing-bangalore" className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold">
                Research Paper Writing <Icon name="ArrowRightIcon" size={16} />
              </Link>
            </div>
          </div>
        </section>

        <CircuitDivider />

        <section className="py-16 bg-secondary" aria-labelledby="matlab-faq-heading">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <span className="micro-label block mb-3">// FREQUENTLY ASKED</span>
            <h2 id="matlab-faq-heading" className="text-section-xl font-bold text-foreground mb-10">MATLAB project questions answered.</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="border border-border rounded p-6 bg-card">
                  <h3 className="font-semibold text-foreground text-sm mb-2">{f.q}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 bg-background" aria-labelledby="matlab-cta-heading">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 id="matlab-cta-heading" className="text-section-xl font-bold text-foreground mb-4">Tell us your topic. Get a quote in 24 hours.</h2>
            <p className="text-muted-foreground text-sm mb-8">Call or WhatsApp +91 95382 08573 · Peenya 2nd Stage, Bengaluru 560058</p>
            <a href={wa(WA_TEMPLATE)} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold">
              <Icon name="ChatBubbleLeftRightIcon" size={16} />
              WhatsApp Us
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <LazyPageExtras />
    </>
  );
}
