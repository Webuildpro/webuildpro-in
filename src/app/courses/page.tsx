import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import CourseVideo from '@/components/CourseVideo';
import EnrolForm from '@/components/EnrolForm';
import FaqSection from '@/components/FaqSection';
import JsonLdScript from '@/components/JsonLdScript';
import LazyPageExtras from '@/components/LazyPageExtras';
import { breadcrumbSchema, courseVideoSchemas, SITE_URL } from '@/lib/jsonld';
import { courses } from '@/lib/data/courses';

const Footer = dynamic(() => import('@/components/Footer'), { ssr: true });

const TITLE = 'Embedded, IoT, PCB & Coding Courses in Bangalore';
const DESCRIPTION =
  'Paid hands-on courses in Bangalore: embedded systems, IoT, PCB design, robotics, full stack and Python ML. Offline from ₹10,000, online from ₹2,000, with certificate.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/courses` },
  openGraph: {
    url: `${SITE_URL}/courses`,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/assets/images/og-webuildpro.jpg', width: 1200, height: 630, alt: 'WEBUILDPRO courses in Bangalore' }],
  },
};

const faqs = [
  { q: 'How much do the courses cost?', a: 'Every course starts from ₹10,000 offline in Bangalore and ₹2,000 online. The final fee depends on duration, depth and hardware. We confirm it in writing before you pay.' },
  { q: 'Are any of these courses free?', a: 'No. All WEBUILDPRO courses and internships are paid programmes.' },
  { q: 'Can I join an internship and a course together?', a: 'Yes. Choose "Internship + Course" in the form. You learn the subject first and then build a longer project as an intern.' },
  { q: 'Which course should I choose?', a: 'Choose embedded systems for firmware and core electronics, IoT for connected devices, PCB design for hardware, robotics and Arduino if you are a beginner, full stack for web development, and Python with machine learning for data and AI.' },
  { q: 'Where are the offline classes held?', a: 'At WEBUILDPRO, Peenya 2nd Stage, Bengaluru 560058. It is convenient from Yeshwanthpur, Jalahalli, Rajajinagar, Vijayanagar, Nagarbhavi and Yelahanka.' },
  { q: 'Can working professionals join?', a: 'Yes. Weekend batches are available for working professionals and students with weekday classes.' },
  { q: 'Will I get a certificate?', a: 'Yes. You receive a certificate after completing the course work and project.' },
];

export default function CoursesPage() {
  return (
    <>
      <JsonLdScript
        nodes={[
          ...courseVideoSchemas('hub'),
          breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Courses', url: '/courses' }]),
          {
            '@type': 'ItemList',
            name: 'Courses in Bangalore by WEBUILDPRO',
            numberOfItems: courses.length,
            itemListElement: courses.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/courses/${c.slug}`, name: c.h1 })),
          },
        ]}
      />
      <Header />
      <main id="main-content" className="min-h-screen bg-background pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link> <span aria-hidden="true">›</span>{' '}
            <span className="text-foreground font-medium" aria-current="page">Courses</span>
          </nav>

          <header className="mb-12">
            <span className="micro-label block mb-3">// PAID COURSES · BANGALORE AND ONLINE</span>
            <h1 className="text-hero-lg font-bold text-foreground mb-5 leading-tight">Embedded, IoT, PCB, Robotics and Coding Courses in Bangalore</h1>
            <p className="text-muted-foreground text-base leading-relaxed max-w-3xl mb-6">
              WEBUILDPRO teaches the same skills we use to build projects and prototypes. Each course is practical, ends with something you built and includes a certificate. Offline classes are in Peenya, Bangalore. Online classes are open to students across India.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="chip-cyan">Offline from ₹10,000</span>
              <span className="chip-cyan">Online from ₹2,000</span>
              <span className="chip-cyan">Certificate on completion</span>
              <span className="chip-cyan">Course + internship option</span>
            </div>
            <a href="#enrol" className="btn-primary inline-flex px-6 py-3 text-sm font-semibold">Get batch dates and final fee</a>
          </header>

          <section className="mb-14" aria-labelledby="list-heading">
            <h2 id="list-heading" className="text-section-xl font-bold text-foreground mb-6">Choose your course</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {courses.map((c) => (
                <Link key={c.slug} href={`/courses/${c.slug}`} className="bg-card border border-border rounded p-6 flex flex-col hover:border-primary/50 transition-colors group">
                  <h3 className="font-bold text-foreground text-base mb-2 group-hover:text-primary transition-colors">{c.h1}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{c.card}</p>
                  <span className="text-xs font-mono text-accent">₹10,000 offline · ₹2,000 online onwards</span>
                </Link>
              ))}
            </div>
          </section>

          <CourseVideo page="hub" />

          <section className="mb-14" aria-labelledby="fees-heading">
            <h2 id="fees-heading" className="text-section-xl font-bold text-foreground mb-4">Course fees in Bangalore and online</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border">
                <thead>
                  <tr className="bg-card text-left text-xs font-mono text-accent">
                    <th className="px-4 py-3">Option</th><th className="px-4 py-3">Starting fee</th><th className="px-4 py-3">Best for</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-t border-border"><td className="px-4 py-3 text-foreground font-medium">Offline course</td><td className="px-4 py-3">₹10,000</td><td className="px-4 py-3">Hands-on hardware practice with a mentor beside you</td></tr>
                  <tr className="border-t border-border"><td className="px-4 py-3 text-foreground font-medium">Online course</td><td className="px-4 py-3">₹2,000</td><td className="px-4 py-3">Students outside Bangalore and software subjects</td></tr>
                  <tr className="border-t border-border"><td className="px-4 py-3 text-foreground font-medium">Internship + course</td><td className="px-4 py-3">Quoted for you</td><td className="px-4 py-3">Students who need an internship and do not know the subject yet</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground mt-3">These are starting fees. Your final fee depends on duration, depth and hardware, and you receive it in writing before you pay.</p>
          </section>

          <section className="mb-14" aria-labelledby="diff-heading">
            <h2 id="diff-heading" className="text-section-xl font-bold text-foreground mb-4">Course, internship or workshop?</h2>
            <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
              <li><strong className="text-foreground">Course:</strong> you want to learn a subject from the start, in order.</li>
              <li><strong className="text-foreground">Internship:</strong> you know the basics and need project experience. See <Link href="/internship-bangalore" className="text-accent underline">internships in Bangalore</Link>.</li>
              <li><strong className="text-foreground">Internship + course:</strong> you need both. Learn first, then build.</li>
              <li><strong className="text-foreground">Workshop:</strong> you are a college booking training for a group. See <Link href="/blog/hands-on-workshops-for-engineering-colleges" className="text-accent underline">workshops for colleges</Link>.</li>
            </ul>
          </section>

          <section id="enrol" className="mb-14 scroll-mt-24" aria-labelledby="enrol-heading">
            <h2 id="enrol-heading" className="text-section-xl font-bold text-foreground mb-2">Enrol or ask about the next batch</h2>
            <p className="text-sm text-muted-foreground mb-6">Pick a course, an internship or both.</p>
            <div className="bg-card border border-border rounded p-6 sm:p-8"><EnrolForm page="/courses" /></div>
          </section>

          <FaqSection faqs={faqs} title="Questions about our courses" />
        </div>
      </main>
      <Footer />
      <LazyPageExtras />
    </>
  );
}
