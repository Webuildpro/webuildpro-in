import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import CourseVideo from '@/components/CourseVideo';
import EnrolForm from '@/components/EnrolForm';
import FaqSection from '@/components/FaqSection';
import JsonLdScript from '@/components/JsonLdScript';
import LazyPageExtras from '@/components/LazyPageExtras';
import MoreGuides from '@/components/MoreGuides';
import { breadcrumbSchema, courseVideoSchemas, ORG_ID, SITE_URL } from '@/lib/jsonld';
import { courses, FEE_OFFLINE, FEE_ONLINE, getCourse } from '@/lib/data/courses';

const Footer = dynamic(() => import('@/components/Footer'), { ssr: true });

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const course = getCourse((await params).slug);
  if (!course) return {};
  const url = `${SITE_URL}/courses/${course.slug}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: course.title,
    description: course.description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: course.title,
      description: course.description,
      images: [{ url: '/assets/images/og-webuildpro.jpg', width: 1200, height: 630, alt: `${course.h1} at WEBUILDPRO` }],
    },
  };
}

const H2 = 'text-section-xl font-bold text-foreground mb-5';
const TD = 'px-4 py-3 align-top';

export default async function CoursePage({ params }: Params) {
  const course = getCourse((await params).slug);
  if (!course) notFound();
  const path = `/courses/${course.slug}`;
  const wa = `https://wa.me/919538208573?text=${encodeURIComponent(`Hi WEBUILDPRO, I want to join the ${course.option} course. Please share the next batch and fee.`)}`;
  const offer = (name: string, price: number) => ({
    '@type': 'Offer',
    name,
    category: 'Paid',
    url: `${SITE_URL}${path}`,
    priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'INR' },
  });

  return (
    <>
      <JsonLdScript
        nodes={[
          ...courseVideoSchemas(course.slug),
          breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Courses', url: '/courses' }, { name: course.h1, url: path }]),
          {
            '@type': 'Course',
            '@id': `${SITE_URL}${path}#course`,
            name: course.h1,
            description: course.description,
            url: `${SITE_URL}${path}`,
            inLanguage: 'en-IN',
            provider: { '@id': ORG_ID, '@type': 'Organization', name: 'WEBUILDPRO India', url: SITE_URL },
            teaches: course.modules.map((m) => m.name.replace(/^\d+\.\s*/, '')),
            offers: [offer('Offline course in Bangalore', FEE_OFFLINE), offer('Online course', FEE_ONLINE)],
          },
        ]}
      />
      <Header />
      <main id="main-content" className="min-h-screen bg-background pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link> <span aria-hidden="true">›</span>{' '}
            <Link href="/courses" className="hover:text-foreground transition-colors">Courses</Link> <span aria-hidden="true">›</span>{' '}
            <span className="text-foreground font-medium" aria-current="page">{course.h1}</span>
          </nav>

          <header className="mb-12">
            <span className="micro-label block mb-3">// PAID COURSE · PEENYA, BANGALORE AND ONLINE</span>
            <h1 className="text-hero-lg font-bold text-foreground mb-5 leading-tight">{course.h1}</h1>
            <p className="text-muted-foreground text-base leading-relaxed mb-6">{course.answer}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#enrol" className="btn-primary inline-flex justify-center px-6 py-3 text-sm font-semibold">Get batch dates and final fee</a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost inline-flex justify-center px-6 py-3 text-sm font-medium">Ask on WhatsApp</a>
            </div>
          </header>

          <section className="mb-14" aria-labelledby="fees">
            <h2 id="fees" className={H2}>{course.option} course fees and modes</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border text-left">
                <thead><tr className="bg-card text-xs font-mono text-accent"><th className={TD}>&nbsp;</th><th className={TD}>Offline in Bangalore</th><th className={TD}>Online</th></tr></thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-t border-border"><td className={`${TD} text-foreground font-medium`}>Starting fee</td><td className={`${TD} text-foreground font-bold`}>₹10,000</td><td className={`${TD} text-foreground font-bold`}>₹2,000</td></tr>
                  <tr className="border-t border-border"><td className={`${TD} text-foreground font-medium`}>Where</td><td className={TD}>WEBUILDPRO, Peenya 2nd Stage, 560058</td><td className={TD}>Anywhere in India</td></tr>
                  <tr className="border-t border-border"><td className={`${TD} text-foreground font-medium`}>Schedule</td><td className={TD}>Weekend batches available</td><td className={TD}>Agreed with you when you join</td></tr>
                  <tr className="border-t border-border"><td className={`${TD} text-foreground font-medium`}>Certificate</td><td className={TD}>Yes, on completion</td><td className={TD}>Yes, on completion</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground mt-3">This is a paid course. Fees shown are starting fees. The final fee depends on depth, duration and hardware, and is confirmed in writing before you pay.</p>
          </section>

          <CourseVideo page={course.slug} />

          <section className="mb-14" aria-labelledby="how">
            <h2 id="how" className={H2}>How the course is taught</h2>
            {course.intro.map((p) => <p key={p} className="text-sm text-muted-foreground leading-relaxed mb-4">{p}</p>)}
          </section>

          <section className="mb-14" aria-labelledby="syllabus">
            <h2 id="syllabus" className={H2}>{course.option} course syllabus</h2>
            <ol className="space-y-3">
              {course.modules.map((m) => (
                <li key={m.name} className="bg-card border border-border rounded p-5">
                  <h3 className="font-semibold text-foreground text-sm mb-1.5">{m.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{m.topics}</p>
                </li>
              ))}
            </ol>
            <p className="text-xs text-muted-foreground mt-3">Modules are adjusted to your level and the duration you choose.</p>
          </section>

          <section className="mb-14" aria-labelledby="projects">
            <h2 id="projects" className={H2}>Projects you can build</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border text-left">
                <thead><tr className="bg-card text-xs font-mono text-accent"><th className={TD}>Project</th><th className={TD}>What it teaches</th></tr></thead>
                <tbody className="text-muted-foreground">
                  {course.projects.map(([name, skill]) => <tr key={name} className="border-t border-border"><td className={`${TD} text-foreground font-medium`}>{name}</td><td className={TD}>{skill}</td></tr>)}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-14" aria-labelledby="tools">
            <h2 id="tools" className={H2}>Tools and technology</h2>
            <ul className="flex flex-wrap gap-2">
              {course.tools.map((t) => <li key={t} className="text-xs px-3 py-1.5 rounded border border-border bg-card text-muted-foreground">{t}</li>)}
            </ul>
          </section>

          <section className="mb-14" aria-labelledby="who">
            <h2 id="who" className={H2}>Who should join</h2>
            <ul className="space-y-2 list-disc pl-5 text-sm text-muted-foreground leading-relaxed">{course.who.map((w) => <li key={w}>{w}</li>)}</ul>
          </section>

          <section className="mb-14" aria-labelledby="compare">
            <h2 id="compare" className={H2}>{course.compareHeading}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border text-left">
                <thead><tr className="bg-card text-xs font-mono text-accent">{course.compare[0].map((h) => <th key={h} className={TD}>{h}</th>)}</tr></thead>
                <tbody className="text-muted-foreground">
                  {course.compare.slice(1).map((r) => <tr key={r[0]} className="border-t border-border">{r.map((c) => <td key={c} className={TD}>{c}</td>)}</tr>)}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-14" aria-labelledby="after">
            <h2 id="after" className={H2}>After the course</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{course.after}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Need project experience too? Choose <strong className="text-foreground">Internship + Course</strong> in the form below, or read about our <Link href="/internship-bangalore" className="text-accent underline">internships in Bangalore</Link>.
            </p>
          </section>

          <section id="enrol" className="mb-14 scroll-mt-24" aria-labelledby="enrol-heading">
            <h2 id="enrol-heading" className={H2}>Join the {course.option} course</h2>
            <div className="bg-card border border-border rounded p-6 sm:p-8"><EnrolForm course={course.option} page={path} /></div>
          </section>

          <FaqSection faqs={course.faqs} title={`${course.option} course: common questions`} />

          <MoreGuides heading="Other courses in Bangalore" links={courses.filter((c) => c.slug !== course.slug).map((c) => ({ href: `/courses/${c.slug}`, label: c.h1 }))} />
          <MoreGuides heading="Related guides" links={course.related} />
        </div>
      </main>
      <Footer />
      <LazyPageExtras />
    </>
  );
}
