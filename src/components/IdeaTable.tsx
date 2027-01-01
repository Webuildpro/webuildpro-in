import React from 'react';
import Link from 'next/link';

interface Props {
  id: string;
  heading: string;
  intro: React.ReactNode;
  headers: string[];
  rows: string[][];
  more?: { href: string; label: string };
}

/** Compact idea table used to answer a specific Search Console query inside an owner page. */
export default function IdeaTable({ id, heading, intro, headers, rows, more }: Props) {
  return (
    <section id={id} className="mb-10 scroll-mt-24">
      <h2 className="text-xl font-bold text-foreground mb-4 leading-snug">{heading}</h2>
      <p className="text-muted-foreground text-sm leading-relaxed mb-5">{intro}</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-border rounded">
          <thead>
            <tr className="bg-card">
              {headers.map((h) => (
                <th key={h} className="px-4 py-2 text-left text-xs font-mono text-accent border-b border-border">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-b border-border last:border-0">
                {row.map((cell, i) => (
                  <td key={i} className={`px-4 py-2 ${i === 0 ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {more && (
        <p className="text-sm mt-4">
          <Link href={more.href} className="text-accent hover:text-accent/80 underline transition-colors">{more.label}</Link>
        </p>
      )}
    </section>
  );
}
