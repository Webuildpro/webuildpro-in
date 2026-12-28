'use client';
import React from 'react';
import Link from 'next/link';

export const ENQUIRY_KEY = 'wbp_enquiry_project';

/** Links to plain /contact and hands the project name to the form via sessionStorage, so no ?project= URLs get crawled. */
export default function EnquireLink({ project, className, children }: { project: string; className?: string; children: React.ReactNode }) {
  const remember = () => {
    try {
      sessionStorage.setItem(ENQUIRY_KEY, project);
    } catch {
      // Storage can be blocked; the link still works, the form just is not prefilled.
    }
  };
  return (
    <Link href="/contact" className={className} onClick={remember}>
      {children}
    </Link>
  );
}
