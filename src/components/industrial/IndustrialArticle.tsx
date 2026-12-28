import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Icon from '@/components/ui/AppIcon';
import CircuitDivider from '@/components/CircuitDivider';
import LazyPageExtras from '@/components/LazyPageExtras';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';
import BlogPostingJsonLd from '@/components/BlogPostingJsonLd';
import JsonLdScript from '@/components/JsonLdScript';
import { faqSchema, serviceSchema } from '@/lib/jsonld';
import type { IndustrialArticleData } from '@/lib/data/industrial-pages';
import IndustrialEnquiryForm from './IndustrialEnquiryForm';
import WorkshopProof from './WorkshopProof';
import ClientBuilds, { LockDemo } from './ClientBuilds';
import ArticleCta, { type CtaKind } from './ArticleCta';

const Footer = dynamic(() => import('@/components/Footer'), { ssr: true });

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://webuildpro.in';
export const GMB_URL = 'https://g.co/kgs/zgjqv4M';
const MAPS_URL = 'https://maps.google.com/?q=WEBUILDPRO+Peenya+Bangalore';
const PHONE = '+919538208573';

export function industrialMetadata(a: IndustrialArticleData): Metadata {
  const url = `${BASE_URL}/blog/${a.slug}`;
  return {
    metadataBase: new URL(BASE_URL),
    title: a.seoTitle,
    description: a.description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: a.title,
      description: a.description,
      type: 'article',
      publishedTime: a.datePublished,
      modifiedTime: a.dateModified,
      authors: ['WEBUILDPRO India'],
      images: [{ url: a.images[0].src, width: a.images[0].width ?? 800, height: a.images[0].height ?? 800, alt: a.images[0].alt }],
    },
  };
}

const inline = (s: string) =>
  s
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, t, h) =>
      h.startsWith('http')
        ? `<a href="${h}" target="_blank" rel="noopener noreferrer" class="text-accent underline hover:text-accent/80">${t}</a>`
        : `<a href="${h}" class="text-accent underline hover:text-accent/80">${t}</a>`,
    );

const slugId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function Body({ content, images }: { content: string; images: IndustrialArticleData['images'] }) {
  const lines = content.split('\n');
  const out: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    const cta = line.match(/^\[\[cta:(fdp|csr|seminar|corporate)(-mid)?\]\]$/);
    if (cta) { out.push(<ArticleCta key={i} kind={cta[1] as CtaKind} mid={Boolean(cta[2])} />); i++; continue; }
    if (line === '[[lock-demo]]') { out.push(<LockDemo key={i} />); i++; continue; }
    const img = line.match(/^\[\[image:(\d)\]\]$/);
    if (img) {
      const im = images[Number(img[1])];
      if (im) {
        out.push(
          <figure key={i} className="my-8">
            <img src={im.src} alt={im.alt} width={im.width ?? 800} height={im.height ?? 800} loading="lazy" decoding="async" className="w-full max-w-md mx-auto rounded border border-border" />
            <figcaption className="text-xs text-muted-foreground text-center mt-2">{im.caption}</figcaption>
          </figure>,
        );
      }
    } else if (line.startsWith('### ')) {
      out.push(<h3 key={i} className="text-base font-bold text-foreground mt-8 mb-3">{line.slice(4)}</h3>);
    } else if (line.startsWith('## ')) {
      out.push(<h2 key={i} id={slugId(line.slice(3))} className="text-xl font-bold text-foreground mt-12 mb-4 leading-snug scroll-mt-24">{line.slice(3)}</h2>);
    } else if (line.startsWith('| ')) {
      const t: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) { t.push(lines[i].trim()); i++; }
      const head = t[0].split('|').filter(Boolean).map((c) => c.trim());
      const rows = t.slice(2).map((r) => r.split('|').filter(Boolean).map((c) => c.trim()));
      out.push(
        <div key={`t${i}`} className="overflow-x-auto my-6">
          <table className="w-full text-sm border border-border rounded">
            <thead><tr className="bg-card">{head.map((h, j) => <th key={j} className="px-4 py-2 text-left text-xs font-mono text-accent border-b border-border">{h}</th>)}</tr></thead>
            <tbody>{rows.map((r, j) => <tr key={j} className="border-b border-border last:border-0">{r.map((c, k) => <td key={k} className="px-4 py-2 text-muted-foreground align-top" dangerouslySetInnerHTML={{ __html: inline(c) }} />)}</tr>)}</tbody>
          </table>
        </div>,
      );
      continue;
    } else if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) { items.push(lines[i].trim().slice(2)); i++; }
      out.push(
        <ul key={`u${i}`} className="space-y-2 my-4 ml-1">
          {items.map((it, j) => (
            <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
              <Icon name="ChevronRightIcon" size={12} className="text-accent flex-shrink-0 mt-1.5" />
              <span dangerouslySetInnerHTML={{ __html: inline(it) }} />
            </li>
          ))}
        </ul>,
      );
      continue;
    } else {
      out.push(<p key={i} className="text-[15px] text-muted-foreground leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: inline(line) }} />);
    }
    i++;
  }
  return <>{out}</>;
}

const ABROAD_HUB = '/blog/ms-abroad-profile-building-projects-bangalore';

export default function IndustrialArticle({ a }: { a: IndustrialArticleData }) {
  const path = `/blog/${a.slug}`;
  const abroad = a.variant === 'abroad';
  const audience = a.formService === 'Faculty Development Programme' ? '// FOR COLLEGES · UNIVERSITIES · FDP COORDINATORS' : a.formService === 'Technical Seminar / Guest Lecture' ? '// FOR ENGINEERING COLLEGES · STUDENTS · STUDENT CHAPTERS' : a.formService === 'Corporate Training / Tech Talk' ? '// FOR IT COMPANIES · INDUSTRY TEAMS · L&D' : a.formService === 'CSR Project' ? '// FOR CSR TEAMS · NGOS · FOUNDATIONS · COLLEGES' : '// FOR INDUSTRIES · COMPANIES · STARTUPS · LABS · INDIVIDUALS';
  const parent = abroad ? { name: 'MS Abroad Projects', url: ABROAD_HUB } : { name: 'Industrial', url: '/industrial' };
  const showParent = parent.url !== path;
  const wa = `https://wa.me/919538208573?text=${encodeURIComponent(`Hi WEBUILDPRO, I found you on "${a.title.split(':')[0]}". I want to discuss: `)}`;
  const headings = a.content.split('\n').filter((l) => l.trim().startsWith('## ')).map((l) => l.trim().slice(3));
  const date = new Date(a.dateModified + 'T00:00:00Z').toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }, ...(showParent ? [parent] : []), { name: a.breadcrumb, url: path }]} />
      <BlogPostingJsonLd headline={a.title} datePublished={a.datePublished} dateModified={a.dateModified} description={a.description} slug={a.slug} image={`${BASE_URL}${a.images[0].src}`} />
      <JsonLdScript
        nodes={[
          serviceSchema({ name: a.serviceName, description: a.description, path, serviceType: a.serviceName, areaServed: 'Bengaluru', audience: abroad ? 'Engineering students and graduates applying for MS / masters abroad, and study-abroad consultants' : 'Industries, companies, startups, R&D labs, colleges and individual inventors' }),
          faqSchema(a.faqs),
          ...(a.extraSchema ?? []),
        ]}
      />
      <Header />
      <main id="main-content" className="bg-background pb-[calc(64px+env(safe-area-inset-bottom))] lg:pb-0">
        {/* Hero */}
        <section className="pt-24 pb-10 blueprint-grid" aria-labelledby="ia-title">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
                <li><Link href="/" className="hover:text-foreground">Home</Link></li>
                <li aria-hidden="true"><Icon name="ChevronRightIcon" size={12} /></li>
                {showParent && (
                  <>
                    <li><Link href={parent.url} className="hover:text-foreground">{parent.name}</Link></li>
                    <li aria-hidden="true"><Icon name="ChevronRightIcon" size={12} /></li>
                  </>
                )}
                <li className="text-foreground font-medium" aria-current="page">{a.breadcrumb}</li>
              </ol>
            </nav>
            <span className="micro-label block mb-3">{abroad ? '// FOR MS-ABROAD ASPIRANTS · ENGINEERING STUDENTS · STUDY-ABROAD CONSULTANTS' : audience}</span>
            <h1 id="ia-title" className="text-hero-lg font-bold text-foreground mb-4 leading-tight max-w-4xl">{a.title}</h1>
            <p className="text-muted-foreground text-base max-w-3xl mb-5 leading-relaxed" dangerouslySetInnerHTML={{ __html: inline(a.intro) }} />
            <p className="text-xs text-muted-foreground font-mono mb-6">WEBUILDPRO India · Peenya, Bengaluru · Updated {date} · {a.readTime}</p>
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <a href={`tel:${PHONE}`} className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold">
                <Icon name="PhoneIcon" size={16} />Call +91 95382 08573
              </a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold">
                <Icon name="ChatBubbleLeftRightIcon" size={16} />WhatsApp an engineer
              </a>
              <a href="#enquiry" className="btn-ghost inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium">
                <Icon name="DocumentTextIcon" size={16} />Send your requirement
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <li><a href={GMB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground"><Icon name="StarIcon" variant="solid" size={14} className="text-primary" />4.7 on Google — read reviews</a></li>
              <li className="inline-flex items-center gap-1.5"><Icon name="MapPinIcon" size={14} className="text-accent" />Lab in Peenya 2nd Stage</li>
              <li className="inline-flex items-center gap-1.5"><Icon name="ShieldCheckIcon" size={14} className="text-accent" />{abroad ? 'You build it, you own it' : 'NDA before drawings'}</li>
              <li className="inline-flex items-center gap-1.5"><Icon name="WrenchScrewdriverIcon" size={14} className="text-accent" />Building since 2021</li>
            </ul>
          </div>
        </section>

        <CircuitDivider />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-4 gap-10">
          <article className="lg:col-span-3 min-w-0">
            <div className="rounded border border-primary/30 bg-primary/5 p-4 mb-8 text-sm">
              <p className="font-semibold text-foreground mb-1">Who this page is for</p>
              <p className="text-muted-foreground leading-relaxed">{a.whoFor}</p>
            </div>
            {a.clientBuilds && <ClientBuilds ids={a.clientBuilds} />}
            <Body content={a.content} images={a.images} />
            {a.proof && <WorkshopProof variant={a.proof} skip={a.images.filter((_, n) => a.content.includes(`[[image:${n}]]`)).map((im) => im.src)} />}

            <section aria-labelledby="ia-faq" className="mt-14">
              <h2 id="ia-faq" className="text-xl font-bold text-foreground mb-6">Frequently asked questions</h2>
              <div className="space-y-3">
                {a.faqs.map((f) => (
                  <details key={f.q} className="bg-card border border-border rounded p-4">
                    <summary className="font-semibold text-foreground text-sm cursor-pointer">{f.q}</summary>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-3">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>

          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="bg-card border border-border rounded p-5">
                <p className="micro-label mb-3">// TALK TO AN ENGINEER</p>
                <a href={`tel:${PHONE}`} className="flex items-center gap-2 text-sm text-foreground font-semibold mb-3 hover:text-primary"><Icon name="PhoneIcon" size={16} className="text-primary" />95382 08573</a>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground mb-3 hover:text-primary"><Icon name="ChatBubbleLeftRightIcon" size={16} className="text-primary" />WhatsApp</a>
                <a href={GMB_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground mb-3 hover:text-primary"><Icon name="StarIcon" size={16} className="text-primary" />Google reviews (4.7★)</a>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-sm text-muted-foreground hover:text-primary"><Icon name="MapPinIcon" size={16} className="text-primary flex-shrink-0 mt-0.5" /><span>Peenya 2nd Stage, Bengaluru 560058 · Mon–Sat 10–7</span></a>
              </div>
              {headings.length > 3 && (
                <nav aria-label="On this page" className="bg-card border border-border rounded p-5 hidden lg:block">
                  <p className="micro-label mb-3">// ON THIS PAGE</p>
                  <ul className="space-y-2">
                    {headings.map((h) => <li key={h}><a href={`#${slugId(h)}`} className="text-xs text-muted-foreground hover:text-foreground leading-relaxed block">{h}</a></li>)}
                  </ul>
                </nav>
              )}
            </div>
          </aside>
        </div>

        <CircuitDivider />

        <section id="enquiry" className="py-14 bg-secondary scroll-mt-20" aria-labelledby="ia-enquiry">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2">
              <span className="micro-label block mb-3">{abroad ? '// FREE PROFILE CALL' : '// INDUSTRIAL ENQUIRY'}</span>
              <h2 id="ia-enquiry" className="text-section-xl font-bold text-foreground mb-4">{abroad ? 'Tell us your target course and intake.' : 'Tell us what you want built.'}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {abroad
                  ? 'Share your branch, target countries, intake and what you have built so far. A mentor calls you back, suggests a project that fits your target programmes, and sends a fixed quote within 24 hours.'
                  : 'A sketch, a WhatsApp voice note or a full spec sheet — any of them is enough to start. You get a call from the engineer who will actually work on it, and a fixed quote within 24 hours.'}
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {(abroad
                  ? ['Students and graduates applying for MS / masters abroad', 'Study-abroad consultants — referral share or white-label', 'Build in the Peenya lab or online with a mentor']
                  : ['Companies, startups, labs, colleges and individuals', 'One unit or a small batch', 'Visit the Peenya lab or work with us remotely']
                ).map((t) => (
                  <li key={t} className="flex gap-2"><Icon name="CheckCircleIcon" size={16} className="text-primary flex-shrink-0 mt-0.5" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              <IndustrialEnquiryForm defaultService={a.formService} sourcePage={path} />
            </div>
          </div>
        </section>

        <section className="py-12" aria-labelledby="ia-related">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 id="ia-related" className="micro-label mb-5">// RELATED SERVICES & GUIDES</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {a.related.map((r) => (
                <Link key={r.href} href={r.href} className="bg-card border border-border rounded p-4 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors flex items-center justify-between gap-2">
                  {r.label}<Icon name="ArrowRightIcon" size={14} className="text-accent flex-shrink-0" />
                </Link>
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
