import React from 'react';
import Icon from '@/components/ui/AppIcon';

/** In-article call to action for the FDP, CSR and seminar pages. Server markup, no images, no client JS. */
const COPY = {
  fdp: {
    top: { h: 'Want WEBUILDPRO to run this FDP on your campus?', p: 'Tell us the department, dates and number of faculty. You get a day-wise plan and a fixed quote within 24 hours.' },
    mid: { h: 'Why colleges choose WEBUILDPRO', pts: ['Taught by engineers who build real projects and client prototypes', 'Faculty build from the first day, in small teams', 'Kits, code and reusable lab experiments included', 'On campus anywhere in India, or at our Bangalore lab'] },
    msg: 'Hi WEBUILDPRO, we want to conduct a faculty development programme. Department and dates: ',
  },
  csr: {
    top: { h: 'Need a technology partner for a CSR project?', p: 'WEBUILDPRO designs, builds, installs and trains. Share the problem and location, and we will suggest a practical plan.' },
    mid: { h: 'Why work with WEBUILDPRO', pts: ['Design, electronics, 3D printing, software and installation in one team', 'One pilot first, so you see it working before you scale', 'Local people trained to run and repair it', 'Clear scope, fixed quote and an agreed support period'] },
    msg: 'Hi WEBUILDPRO, we are looking for a technology partner for a CSR project. Details: ',
  },
  seminar: {
    top: { h: 'Want WEBUILDPRO to conduct this seminar at your college?', p: 'Tell us the topic, department, semester and possible dates. You get a session outline and a fixed quote within 24 hours.' },
    mid: { h: 'Why colleges choose WEBUILDPRO', pts: ['Speakers who build real projects and prototypes', 'Live demos, not only slides', 'Matched to your semester and branch', 'On campus across India, or online'] },
    msg: 'Hi WEBUILDPRO, we want to conduct a technical seminar. College, topic and dates: ',
  },
  corporate: {
    top: { h: 'Planning a session for your team?', p: 'Tell us the team, topic, group size and city. We will suggest a format and send a fixed quote within 24 hours.' },
    mid: { h: 'Why teams choose WEBUILDPRO', pts: ['Engineers who build, not career presenters', 'Examples close to your own work', 'NDA available before we talk details', 'At your office or online'] },
    msg: 'Hi WEBUILDPRO, we want a technical session for our team. Company, topic and group size: ',
  },
};

export type CtaKind = keyof typeof COPY;

export default function ArticleCta({ kind, mid }: { kind: CtaKind; mid: boolean }) {
  const c = COPY[kind];
  return (
    <aside aria-label={mid ? c.mid.h : c.top.h} className="my-8 rounded border border-primary/40 bg-primary/5 p-5">
      <p className="font-bold text-foreground mb-2">{mid ? c.mid.h : c.top.h}</p>
      {mid ? (
        <ul className="grid sm:grid-cols-2 gap-2 mb-4">
          {c.mid.pts.map((t) => (
            <li key={t} className="flex gap-2 text-sm text-muted-foreground"><Icon name="CheckCircleIcon" size={16} className="text-primary flex-shrink-0 mt-0.5" />{t}</li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{c.top.p}</p>
      )}
      <div className="flex flex-col sm:flex-row gap-3">
        <a href={`https://wa.me/919538208573?text=${encodeURIComponent(c.msg)}`} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold"><Icon name="ChatBubbleLeftRightIcon" size={16} />WhatsApp us now</a>
        <a href="#enquiry" className="btn-ghost inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold"><Icon name="DocumentTextIcon" size={16} />Fill the enquiry form</a>
      </div>
    </aside>
  );
}
