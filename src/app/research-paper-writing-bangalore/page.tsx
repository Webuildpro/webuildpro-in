import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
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
const PATH = '/research-paper-writing-bangalore';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: 'Research Paper Writing in Bangalore | IEEE, Scopus Paper Help',
  description:
    'Research paper writing for engineering, MCA and MTech students in Bangalore — IEEE, Springer and Elsevier format, literature survey, results, plagiarism check and journal selection.',
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: {
    url: `${BASE_URL}${PATH}`,
    title: 'Research Paper Writing Services in Bangalore | WEBUILDPRO',
    description:
      'Turn your project into an IEEE-format research paper — writing, figures, references, similarity check and genuine journal or conference selection.',
    images: [{ url: '/assets/images/og-webuildpro.jpg', width: 1200, height: 630, alt: 'Research paper writing in Bangalore — WEBUILDPRO' }],
  },
};

const services = [
  { title: 'Conference paper writing', body: 'IEEE two-column conference papers (4–6 pages) written from your project work and results.' },
  { title: 'Journal paper writing', body: 'Longer Scopus / UGC-CARE / Springer / Elsevier journal manuscripts with full literature review.' },
  { title: 'Literature survey & review papers', body: 'Structured survey of 20–40 recent papers with comparison tables and research gap.' },
  { title: 'Figures, graphs & tables', body: 'Publication-quality plots from your MATLAB, Python or hardware results, block diagrams and flowcharts.' },
  { title: 'Formatting & references', body: 'IEEE, APA, Springer LNCS or Elsevier templates, numbered citations and reference cleanup.' },
  { title: 'Similarity check & rewriting', body: 'Similarity report and genuine rewriting of flagged sections — no synonym-spinner text.' },
  { title: 'Journal & conference selection', body: 'Shortlist of genuine, indexed venues that fit your topic, timeline and budget.' },
  { title: 'Reviewer response & revisions', body: 'Point-by-point response letters and revised manuscripts after peer review.' },
  { title: 'Thesis & project report', body: 'BE / MCA / MTech project reports and theses in VTU or your university format.' },
];

const inputs = [
  { label: 'Paper type', detail: 'Conference, journal, review/survey paper or thesis chapter' },
  { label: 'Project title & abstract', detail: 'Your working title and synopsis (rough draft is fine)' },
  { label: 'Domain & branch', detail: 'e.g. ECE – wireless communication, EEE – EV, CSE – ML' },
  { label: 'Your work & results', detail: 'Code, MATLAB/Simulink files, output graphs, hardware photos, data or readings' },
  { label: 'Base paper / references', detail: 'IEEE base paper or any papers your guide gave you' },
  { label: 'Target venue & format', detail: 'Conference/journal name if known, or "suggest one"; IEEE / Springer / Elsevier / college format' },
  { label: 'Authors & affiliations', detail: 'Full names, guide name, department, college, emails, author order' },
  { label: 'Similarity limit', detail: 'Your university or journal limit, e.g. below 10% or 15%' },
  { label: 'Deadline', detail: 'Submission date or review date' },
];

const steps = [
  { title: 'Send your inputs', body: 'WhatsApp the details below with your project files. We review them within 24 hours.' },
  { title: 'Outline & quote', body: 'You get a section-wise outline, the target venue shortlist and a fixed quote.' },
  { title: 'Draft & figures', body: 'We write the full draft, build figures and tables, and format references.' },
  { title: 'Review & finalise', body: 'You and your guide review; we revise, run the similarity check and deliver Word + LaTeX/PDF.' },
  { title: 'Submission support', body: 'Help with submission portals, copyright forms and reviewer responses.' },
];

const faqs = [
  { q: 'Do you write research papers in Bangalore?', a: 'Yes. WEBUILDPRO in Peenya, Bangalore writes and formats research papers for BE, BTech, MCA, MTech and PhD-track students, based on their own project work. We work in person or fully online across India.' },
  { q: 'Which formats do you support?', a: 'IEEE conference and journal templates, Springer (including LNCS), Elsevier, APA and your college or university format. We deliver in Word and, where the venue requires it, LaTeX/Overleaf.' },
  { q: 'Do you guarantee publication in Scopus or IEEE?', a: 'No — and you should be wary of anyone who does. Acceptance depends on independent peer review. We write to the venue standard, choose suitable genuine venues and support revisions, which gives your paper the best real chance.' },
  { q: 'Will my paper pass the plagiarism check?', a: 'Every paper is written fresh from your work and checked for similarity before delivery. We rewrite flagged sections properly and cite every source, aiming for your university or journal limit.' },
  { q: 'Do I need a project before you can write a paper?', a: 'Yes. A paper must report real work and real results. If you do not have a project yet, we can build the MATLAB, software or hardware project first and then write the paper from it.' },
  { q: 'How long does paper writing take?', a: 'A conference paper usually takes 5 to 10 days from receiving your inputs. Journal and review papers take 2 to 3 weeks depending on length and revisions.' },
  { q: 'How much does research paper writing cost?', a: 'It depends on paper type, length and whether figures, literature survey or LaTeX formatting are needed. Send your inputs and we give a fixed quote within 24 hours.' },
];

const WA_TEMPLATE = `Hi WEBUILDPRO, I need help with a research paper.
Name:
Degree, branch & college:
Paper type (conference / journal / review / thesis):
Project title:
Domain:
What I have (code / results / hardware / data):
Base paper or references (yes/no):
Target venue & format (or "suggest one"):
Number of authors:
Similarity limit:
Deadline:`;
const waLink = `https://wa.me/919538208573?text=${encodeURIComponent(WA_TEMPLATE)}`;

export default function ResearchPaperWritingPage() {
  return (
    <>
      <JsonLdScript
        nodes={[
          serviceSchema({
            name: 'Research Paper Writing for Engineering Students',
            description: 'IEEE, Springer and Elsevier-format research paper writing, literature survey, figures, similarity check and journal selection for engineering, MCA and MTech students.',
            path: PATH,
            serviceType: 'Academic research paper writing support',
            audience: 'Engineering, MCA and MTech students',
          }),
          faqSchema(faqs),
        ]}
      />
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }, { name: 'Research Paper Writing in Bangalore', url: PATH }]} />
      <Header />
      <main id="main-content" className="pb-[calc(64px+env(safe-area-inset-bottom))] lg:pb-0">
        <section className="relative pt-24 pb-16 bg-background blueprint-grid" aria-labelledby="paper-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-xs text-muted-foreground">
                <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
                <li aria-hidden="true"><Icon name="ChevronRightIcon" size={12} /></li>
                <li className="text-foreground font-medium" aria-current="page">Research Paper Writing</li>
              </ol>
            </nav>
            <span className="micro-label block mb-3">// RESEARCH PAPER WRITING · BANGALORE</span>
            <h1 id="paper-heading" className="text-hero-lg font-bold text-foreground mb-4">
              Research Paper Writing in Bangalore for Engineering &amp; MTech Students
            </h1>
            <p className="text-muted-foreground text-base max-w-3xl mb-8 leading-relaxed">
              Turn your final year, MCA or MTech project into a properly structured research paper. WEBUILDPRO&apos;s engineers in Peenya, Bengaluru write the paper from your own work and results — literature survey, methodology, publication-quality graphs, references and IEEE, Springer or Elsevier formatting — then run a similarity check and help you choose a genuine conference or journal. Because we also build projects, we understand the engineering behind every figure.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="chip-cyan">IEEE · Springer · Elsevier</span>
              <span className="chip-cyan">Conference &amp; Journal</span>
              <span className="chip-cyan">Similarity Checked</span>
              <span className="chip-cyan">Word + LaTeX</span>
              <span className="chip-cyan">Online Pan-India</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold">
                <Icon name="ChatBubbleLeftRightIcon" size={16} />
                Send Paper Details on WhatsApp
              </a>
              <Link href="/contact?project=Research%20paper%20writing" rel="nofollow" className="btn-ghost inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-medium">
                <Icon name="DocumentTextIcon" size={16} />
                Get a Free Quote
              </Link>
            </div>
          </div>
        </section>

        <CircuitDivider />

        <section className="py-16 bg-background" aria-labelledby="services-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <span className="micro-label block mb-3">// WHAT WE WRITE</span>
            <h2 id="services-heading" className="text-section-xl font-bold text-foreground mb-10">From first draft to reviewer response.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((s) => (
                <div key={s.title} className="bg-card border border-border rounded p-5">
                  <h3 className="font-semibold text-foreground text-sm mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CircuitDivider />

        <section className="py-16 bg-secondary" aria-labelledby="inputs-heading">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <span className="micro-label block mb-3">// INPUT FORMAT</span>
            <h2 id="inputs-heading" className="text-section-xl font-bold text-foreground mb-3">What to send us</h2>
            <p className="text-muted-foreground text-sm mb-8 max-w-3xl">
              Send these details and files on WhatsApp. The more you share, the faster and more accurate your paper. Missing something? Send what you have — we will tell you what else is needed.
            </p>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-border rounded bg-card">
                <thead>
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-mono text-accent border-b border-border">Input</th>
                    <th className="px-4 py-2 text-left text-xs font-mono text-accent border-b border-border">What to include</th>
                  </tr>
                </thead>
                <tbody>
                  {inputs.map((r) => (
                    <tr key={r.label} className="border-b border-border last:border-0">
                      <td className="px-4 py-2 font-semibold text-foreground align-top whitespace-nowrap">{r.label}</td>
                      <td className="px-4 py-2 text-muted-foreground">{r.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-card border border-border rounded p-5">
              <p className="micro-label mb-3">// COPY THIS MESSAGE</p>
              <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-mono leading-relaxed mb-4">{WA_TEMPLATE}</pre>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold">
                <Icon name="ChatBubbleLeftRightIcon" size={16} />
                Open in WhatsApp
              </a>
            </div>
          </div>
        </section>

        <CircuitDivider />

        <section className="py-16 bg-background" aria-labelledby="paper-process-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <span className="micro-label block mb-3">// HOW IT WORKS</span>
            <h2 id="paper-process-heading" className="text-section-xl font-bold text-foreground mb-10">Five steps to a submission-ready paper.</h2>
            <ol className="grid grid-cols-1 md:grid-cols-5 gap-5">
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

        <section className="py-14 bg-secondary" aria-labelledby="honest-heading">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="border border-primary/40 rounded p-8 bg-primary/5">
              <h2 id="honest-heading" className="text-section-xl font-bold text-foreground mb-3">Our publishing promise</h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2"><Icon name="CheckCircleIcon" size={16} className="text-primary flex-shrink-0 mt-0.5" />Every paper is written from your real project work and results — never fabricated data.</li>
                <li className="flex gap-2"><Icon name="CheckCircleIcon" size={16} className="text-primary flex-shrink-0 mt-0.5" />Only genuine, verifiable venues — no predatory or fake-indexed journals.</li>
                <li className="flex gap-2"><Icon name="CheckCircleIcon" size={16} className="text-primary flex-shrink-0 mt-0.5" />No fake &quot;guaranteed acceptance&quot; — peer review decides, we prepare you for it.</li>
                <li className="flex gap-2"><Icon name="CheckCircleIcon" size={16} className="text-primary flex-shrink-0 mt-0.5" />We explain the paper so you can present it and answer questions confidently.</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-5">
                Want to write it yourself? Read our free guide: <Link href="/blog/how-to-write-ieee-research-paper-for-final-year-project" className="text-accent underline">how to write an IEEE research paper from your final year project</Link>.
              </p>
            </div>
          </div>
        </section>

        <CircuitDivider />

        <section className="py-14 bg-background" aria-labelledby="no-project-heading">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 id="no-project-heading" className="text-section-xl font-bold text-foreground mb-3">No project yet?</h2>
            <p className="text-muted-foreground text-sm mb-6 max-w-2xl mx-auto">
              We build the project first — MATLAB and Simulink simulations, software, IoT or hardware — then write the paper from the results.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {[
                { label: 'MATLAB & Simulink projects', href: '/matlab-projects-bangalore' },
                { label: 'MATLAB projects for MTech', href: '/blog/matlab-projects-for-mtech' },
                { label: 'IEEE projects in Bangalore', href: '/blog/ieee-projects-in-bangalore' },
                { label: 'Final year projects', href: '/final-year-projects-bangalore' },
              ].map((b) => (
                <Link key={b.href} href={b.href} className="btn-ghost inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium">
                  {b.label} <Icon name="ArrowRightIcon" size={14} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CircuitDivider />

        <section className="py-16 bg-secondary" aria-labelledby="paper-faq-heading">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <span className="micro-label block mb-3">// FREQUENTLY ASKED</span>
            <h2 id="paper-faq-heading" className="text-section-xl font-bold text-foreground mb-10">Research paper questions answered.</h2>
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
      </main>
      <Footer />
      <LazyPageExtras />
    </>
  );
}
