import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { courses } from '@/lib/data/courses';
import Header from '@/components/Header';
import dynamic from 'next/dynamic';
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true });
import LazyPageExtras from '@/components/LazyPageExtras';

import { branchData } from '@/lib/data/projects';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://webuildpro.in';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: 'Sitemap — All Pages',
  description: 'Complete sitemap of WEBUILDPRO India — all pages, project titles and blog articles. Engineering projects, internships and industrial prototypes in Bangalore.',
  alternates: {
    canonical: `${BASE_URL}/sitemap`,
  },
  robots: { index: true, follow: true },
};

const mainPages = [
  { label: 'Home — Engineering Projects in Bangalore', href: '/' },
  { label: 'Projects Hub — All Engineering Branches', href: '/projects' },
  { label: 'Mini Projects — 1st to 6th Semester, All Branches', href: '/mini-projects' },
  { label: 'Industrial Prototype Development in Bangalore', href: '/industrial' },
  { label: 'MATLAB & Simulink Projects in Bangalore', href: '/matlab-projects-bangalore' },
  { label: 'Research Paper Writing in Bangalore', href: '/research-paper-writing-bangalore' },
  { label: 'Engineering Internship in Bangalore', href: '/internships' },
  { label: 'Internship in Bangalore for Engineering Students', href: '/internship-bangalore' },
  { label: 'Courses in Bangalore', href: '/courses' },
  ...courses.map((c) => ({ label: c.h1, href: `/courses/${c.slug}` })),
  { label: 'About WEBUILDPRO India — Engineering Company in Bangalore', href: '/about' },
  { label: 'Contact — Project Centre Near Me Bangalore', href: '/contact' },
  { label: 'Blog — Engineering Guides and Insights', href: '/blog' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
];

const branchPages = [
  { label: 'CSE Final Year Projects in Bangalore', href: '/projects/cse', slug: 'cse' },
  { label: 'Mechanical Engineering Projects in Bangalore', href: '/projects/mechanical', slug: 'mechanical' },
  { label: 'ECE Projects in Bangalore', href: '/projects/ece', slug: 'ece' },
  { label: 'EEE Projects in Bangalore', href: '/projects/eee', slug: 'eee' },
  { label: 'Civil Engineering Projects in Bangalore', href: '/projects/civil', slug: 'civil' },
];

const eceSubCategories = [
  { label: 'IoT projects in Bangalore', href: '/projects/ece/iot-projects-in-bangalore' },
  { label: 'Embedded systems projects in Bangalore', href: '/projects/ece/embedded-systems-projects-in-bangalore' },
  { label: 'Robotics projects in Bangalore', href: '/projects/ece/robotics-projects-in-bangalore' },
  { label: 'Drone projects in Bangalore', href: '/projects/ece/drone-projects-in-bangalore' },
  { label: 'VLSI projects in Bangalore', href: '/projects/ece/vlsi-projects-in-bangalore' },
  { label: 'Biomedical projects in Bangalore', href: '/projects/ece/biomedical-projects-in-bangalore' },
  { label: 'Communication projects in Bangalore', href: '/projects/ece/communication-projects-in-bangalore' },
];

const cseSubCategories = [
  { label: 'Machine learning projects in Bangalore', href: '/projects/cse/machine-learning-projects-in-bangalore' },
  { label: 'AI projects in Bangalore', href: '/projects/cse/ai-projects-in-bangalore' },
  { label: 'Data science projects in Bangalore', href: '/projects/cse/data-science-projects-in-bangalore' },
  { label: 'Blockchain projects in Bangalore', href: '/projects/cse/blockchain-projects-in-bangalore' },
  { label: 'IoT projects in Bangalore for CSE', href: '/projects/cse/iot-projects-in-bangalore' },
  { label: 'Python projects in Bangalore', href: '/projects/cse/python-projects-in-bangalore' },
  { label: 'Image processing projects in Bangalore', href: '/projects/cse/image-processing-projects-in-bangalore' },
  { label: 'Cyber security projects in Bangalore', href: '/projects/cse/cybersecurity-projects-in-bangalore' },
];

const mechanicalSubCategories = [
  { label: 'Automobile projects in Bangalore', href: '/projects/mechanical/automobile-projects-in-bangalore' },
  { label: 'Hydraulics & pneumatics projects in Bangalore', href: '/projects/mechanical/hydraulics-pneumatics-projects-in-bangalore' },
  { label: 'Robotics & mechatronics projects in Bangalore', href: '/projects/mechanical/robotics-mechatronics-projects-in-bangalore' },
  { label: 'Design & analysis projects in Bangalore', href: '/projects/mechanical/design-analysis-projects-in-bangalore' },
  { label: 'Agricultural projects in Bangalore', href: '/projects/mechanical/agricultural-projects-in-bangalore' },
  { label: 'Renewable energy projects in Bangalore', href: '/projects/mechanical/renewable-energy-projects-in-bangalore' },
];

const eeeSubCategories = [
  { label: 'Power electronics projects in Bangalore', href: '/projects/eee/power-electronics-projects-in-bangalore' },
  { label: 'PLC & automation projects in Bangalore', href: '/projects/eee/plc-automation-projects-in-bangalore' },
  { label: 'Electric vehicle (EV) projects in Bangalore', href: '/projects/eee/ev-projects-in-bangalore' },
  { label: 'Solar energy projects in Bangalore for EEE', href: '/projects/eee/solar-energy-projects-in-bangalore' },
  { label: 'Motor control projects in Bangalore', href: '/projects/eee/motor-control-projects-in-bangalore' },
];

const projectListPages = [
  { label: 'ECE project list — printable PDF', href: '/project-list/ece' },
  { label: 'CSE project list — printable PDF', href: '/project-list/cse' },
  { label: 'EEE project list — printable PDF', href: '/project-list/eee' },
  { label: 'Mechanical project list — printable PDF', href: '/project-list/mechanical' },
  { label: 'Civil project list — printable PDF', href: '/project-list/civil' },
];

const landingPages = [
  { label: 'Best Engineering Project Centre in Bangalore', href: '/project-centre-bangalore' },
  { label: 'Final Year Engineering Projects in Bangalore', href: '/final-year-projects-bangalore' },
  { label: 'Engineering Internship Centre in Bangalore', href: '/internship-bangalore' },
  { label: 'Engineering & Final Year Projects in Vijayanagar', href: '/engineering-projects-vijayanagar' },
  { label: 'Engineering & Final Year Projects in Jayanagar', href: '/engineering-projects-jayanagar' },
  { label: 'Engineering & Final Year Projects in BTM Layout', href: '/engineering-projects-btm-layout' },
  { label: 'Engineering & Final Year Projects in Yelahanka', href: '/engineering-projects-yelahanka' },
];

const blogArticles = [
  { label: 'How to Choose a Final Year Engineering Project That Actually Impresses the Panel', href: '/blog/how-to-choose-final-year-engineering-project' },
  { label: 'Final Year Project Cost in Bangalore: What You Should Actually Be Paying (2026)', href: '/blog/final-year-project-cost-bangalore-2026' },
  { label: 'IEEE vs Non-IEEE Projects: Which One Should You Pick?', href: '/blog/ieee-vs-non-ieee-projects' },
  { label: 'A Realistic Timeline for Building a Working Hardware Project', href: '/blog/realistic-timeline-hardware-project' },
  { label: 'How Startups in Bangalore Can Build a Hardware Prototype Without an In-House Team', href: '/blog/startups-bangalore-hardware-prototype' },
  { label: 'Drone Development in India: Rules, Costs and What\'s Actually Possible in 2026', href: '/blog/drone-development-india-2026' },
  { label: 'Best Project Centre in Bangalore: How to Actually Choose One (2026 Guide)', href: '/blog/best-project-centre-bangalore-guide' },
  { label: 'Final Year Engineering Projects in Bangalore: Complete Guide for 2026', href: '/blog/final-year-projects-bangalore-complete-guide' },
  { label: 'Best CSE / AI-ML Final Year Projects in Bangalore (with Ideas)', href: '/blog/best-cse-aiml-final-year-projects-bangalore' },
  { label: 'Top Electronics & ECE Projects in Bangalore for Final Year', href: '/blog/top-electronics-ece-projects-bangalore' },
  { label: 'Mechanical Engineering Projects in Bangalore: Ideas + Where to Build Them', href: '/blog/mechanical-engineering-projects-bangalore' },
  { label: 'EEE & Electrical Projects in Bangalore: 2026 Project Ideas', href: '/blog/eee-electrical-projects-bangalore' },
  { label: 'Civil Engineering Projects in Bangalore: Modern Ideas for Final Year', href: '/blog/civil-engineering-projects-bangalore' },
  { label: 'Best Internship Centre in Bangalore for Engineering Students (Online & Offline)', href: '/blog/best-internship-centre-bangalore' },
  { label: 'Online vs Offline Engineering Projects: Which Is Right for You?', href: '/blog/online-vs-offline-engineering-projects' },
  { label: 'How Much Do Final Year Projects Cost in Bangalore? (2026 Price Guide)', href: '/blog/how-much-do-final-year-projects-cost-bangalore' },
  { label: 'Final Year Project Ideas 2027: 38 New Topics for Every Engineering Branch', href: '/blog/final-year-project-ideas-2027' },
  { label: 'Final Year Projects for CSE 2027: 24 New Major Project Ideas', href: '/blog/final-year-projects-for-cse-2027' },
  { label: 'ECE Final Year Projects 2027: 26 New Project Ideas for ECE Students', href: '/blog/final-year-projects-for-ece-2027' },
  { label: 'EEE Final Year Projects 2027: 21 New Electrical Project Ideas', href: '/blog/final-year-projects-for-eee-2027' },
  { label: 'Mechanical Final Year Projects 2027: 24 New Ideas for Mechanical Engineering', href: '/blog/final-year-projects-for-mechanical-2027' },
  { label: 'Civil Engineering Final Year Projects 2027: 20 New Project Ideas', href: '/blog/final-year-projects-for-civil-2027' },
  { label: 'AIML Final Year Projects 2027: 22 New AI & ML Project Ideas', href: '/blog/final-year-projects-for-aiml-2027' },
  { label: 'ISE Final Year Projects 2027: 20 New Information Science Project Ideas', href: '/blog/final-year-projects-for-ise-2027' },
  { label: 'Aeronautical Final Year Projects 2027: 18 New Project Ideas', href: '/blog/final-year-projects-for-aeronautical-2027' },
  { label: 'BCA Final Year Projects 2027: 22 New Project Topics with Source Code', href: '/blog/bca-final-year-projects-2027' },
  { label: 'MCA Final Year Projects 2027: 20 New Project Ideas for MCA Students', href: '/blog/mca-final-year-projects-2027' },
  { label: 'Diploma Final Year Projects 2027: 24 New Ideas for Polytechnic Students', href: '/blog/diploma-final-year-projects-2027' },
  { label: 'Mini Project Ideas 2027: 34 New Mini Projects for Engineering Students', href: '/blog/mini-project-ideas-2027' },
  { label: 'Mini Projects for CSE 2027: 30 New Mini Project Ideas for Computer Science', href: '/blog/mini-projects-for-cse-2027' },
  { label: 'Mini Projects for ECE 2027: 30 New ECE Mini Project Ideas', href: '/blog/mini-projects-for-ece-2027' },
  { label: 'Mini Projects for EEE 2027: 24 New Electrical Mini Project Ideas', href: '/blog/mini-projects-for-eee-2027' },
  { label: 'Mini Projects for Mechanical 2027: 24 New Mechanical Mini Project Ideas', href: '/blog/mini-projects-for-mechanical-2027' },
  { label: 'Mini Projects for Civil 2027: 20 New Civil Engineering Mini Project Ideas', href: '/blog/mini-projects-for-civil-2027' },
  { label: 'Mini Projects for AIML 2027: 24 New AI & ML Mini Project Ideas', href: '/blog/mini-projects-for-aiml-2027' },
  { label: 'IoT Projects 2027: 18 New IoT Project Ideas for Engineering Students', href: '/blog/iot-projects-2027' },
  { label: 'AI & Machine Learning Projects 2027: 18 New Ideas for Final Year', href: '/blog/ai-ml-projects-2027' },
  { label: 'Agentic AI Projects 2027: 15 New AI Agent Project Ideas for Students', href: '/blog/agentic-ai-projects-2027' },
  { label: 'Embedded Systems Projects 2027: 24 New Ideas for ECE & EEE', href: '/blog/embedded-systems-projects-2027' },
  { label: 'Robotics Projects 2027: 22 New Robot Project Ideas for Engineering Students', href: '/blog/robotics-projects-2027' },
  { label: 'Drone Projects 2027: 18 New Drone Project Ideas for Engineering Students', href: '/blog/drone-projects-for-engineering-students-2027' },
  { label: 'MATLAB Projects 2027: 24 New MATLAB & Simulink Project Ideas', href: '/blog/matlab-projects-2027' },
  { label: 'EV Projects 2027: 20 New Electric Vehicle Project Ideas for Engineering Students', href: '/blog/ev-projects-2027' },
  { label: 'IEEE Projects 2027: 30 New IEEE Project Titles for CSE, ECE & EEE', href: '/blog/ieee-projects-2027' },
  { label: 'Python Projects 2027: 30 New Python Project Ideas for Students', href: '/blog/python-projects-2027' },
  { label: 'VLSI Projects for ECE 2027: 20 New VLSI & FPGA Project Ideas', href: '/blog/vlsi-projects-for-ece-2027' },
  { label: 'MVP Development Company in Bangalore: Hardware, IoT & App MVPs Built Fast', href: '/blog/mvp-development-company-bangalore' },
  { label: 'Hardware MVP for Startups: How to Build a Working MVP in Weeks (Bangalore)', href: '/blog/hardware-mvp-for-startups' },
  { label: 'Hardware Prototyping Company in Bangalore: Electronics, Mechanical & Firmware in One Lab', href: '/blog/hardware-prototyping-company-bangalore' },
  { label: 'Electronics Prototyping in Bangalore: Circuit, PCB & Firmware Prototypes', href: '/blog/electronics-prototyping-bangalore' },
  { label: 'Mechanical Prototyping & 3D Printing in Bangalore: Parts, Enclosures & Mechanisms', href: '/blog/mechanical-prototyping-3d-printing-bangalore' },
  { label: 'Product Development Company in Bangalore: Idea to Working Product, End to End', href: '/blog/product-development-company-bangalore' },
  { label: 'Embedded Product Development in Bangalore: Firmware, Boards & Connected Devices', href: '/blog/embedded-product-development-bangalore' },
  { label: 'MVP App Development in Bangalore: Apps & Dashboards for Products and Startups', href: '/blog/mvp-app-development-bangalore' },
  { label: 'How to Make a Prototype of Your Invention (and Where to Get It Built in Bangalore)', href: '/blog/how-to-make-a-prototype-of-your-invention' },
  { label: 'Custom IoT Trainer Kits for Engineering Colleges & Labs (Built in Bangalore)', href: '/blog/iot-trainer-kit-for-engineering-colleges' },
  { label: 'Custom Embedded Systems Trainer Kits for College Labs', href: '/blog/embedded-systems-trainer-kit-custom' },
  { label: 'Drone Lab Setup for Engineering Colleges: Kits, Builds & Training', href: '/blog/drone-lab-setup-for-engineering-colleges' },
  { label: 'Robotics Lab Setup for Engineering Colleges: Custom Robots, Kits & Curriculum', href: '/blog/robotics-lab-setup-for-engineering-colleges' },
  { label: 'IoT Lab & Centre of Excellence Setup for Engineering Colleges', href: '/blog/iot-lab-setup-centre-of-excellence' },
  { label: 'Custom Working Models & Demonstration Kits for Engineering Labs', href: '/blog/custom-working-models-for-engineering-labs' },
  { label: 'Hands-On Technical Workshops for Engineering Colleges: IoT, Drones, Robotics, AI & Coding', href: '/blog/hands-on-workshops-for-engineering-colleges' },
  { label: 'IoT Workshop for Engineering Students: 1, 3 & 5-Day Hands-On IoT Training', href: '/blog/iot-workshop-for-engineering-students' },
  { label: 'Drone Workshop for Students: Hands-On Drone Building & Flying (1–5 Days)', href: '/blog/drone-workshop-for-students' },
  { label: 'Robotics Workshop for Students: Hands-On Robot Building for Colleges & Schools', href: '/blog/robotics-workshop-for-students' },
  { label: 'AI & Machine Learning Workshop for Students: Hands-On AI, ML & GenAI Training', href: '/blog/ai-ml-workshop-for-students' },
  { label: 'Arduino & Embedded Systems Workshop: Hands-On Training for Engineering Students', href: '/blog/arduino-embedded-systems-workshop' },
  { label: 'Coding Workshop for College Students: Python, Web & App Development (Hands-On)', href: '/blog/coding-workshop-for-college-students' },
  { label: 'Technical Seminars for Engineering Students: AI, IoT, Robotics & Drones, With Live Demos', href: '/blog/technical-seminars-for-engineering-students' },
  { label: 'AI Seminar for Engineering Students: Generative AI & Agentic AI, Demonstrated Live', href: '/blog/ai-seminar-for-engineering-students' },
  { label: 'IoT Seminar for Engineering Students: From Sensor to Cloud Dashboard, Live', href: '/blog/iot-seminar-for-engineering-students' },
  { label: 'Robotics Seminar for Engineering Students: How Robots Sense, Decide and Move', href: '/blog/robotics-seminar-for-engineering-students' },
  { label: 'Drone Seminar for Engineering Students: How Drones Fly, Carry and Navigate', href: '/blog/drone-seminar-for-engineering-students' },
  { label: 'Guest Lecture Topics for Engineering Students: 30 Expert Talk Ideas by Department', href: '/blog/guest-lecture-topics-for-engineering-students' },
  { label: 'Technical Seminars in Bangalore for Colleges, Student Chapters & Companies', href: '/blog/technical-seminars-in-bangalore' },
  { label: 'Corporate Technical Seminars & Tech Talks: AI, IoT and Hardware for IT and Industry Teams', href: '/blog/corporate-technical-seminars-and-tech-talks' },
  { label: 'AI Training for Employees: Practical Corporate AI Workshops for Indian Companies', href: '/blog/ai-training-for-employees' },
  { label: 'How to Organise a Technical Seminar in College: Timeline, Checklist & Report', href: '/blog/how-to-organise-a-technical-seminar-in-college' },
  { label: 'Technical Seminar Topics for CSE 2027: 30 Topics With What to Cover', href: '/blog/technical-seminar-topics-for-cse' },
  { label: 'Technical Seminar Topics for ECE 2027: 28 Topics in Embedded, IoT, VLSI & Communication', href: '/blog/technical-seminar-topics-for-ece' },
  { label: 'Technical Seminar Topics for EEE 2027: 25 Topics in Power, EV, Drives & Automation', href: '/blog/technical-seminar-topics-for-eee' },
  { label: 'Seminar Topics for Mechanical Engineering 2027: 25 Topics With Key Questions', href: '/blog/seminar-topics-for-mechanical-engineering' },
  { label: 'Seminar Topics for Civil Engineering 2027: 25 Topics in Structures, Materials & Smart Infrastructure', href: '/blog/seminar-topics-for-civil-engineering' },
  { label: 'Technical Seminar Report Format & PPT Outline for Engineering Students (2027)', href: '/blog/technical-seminar-report-format' },
  { label: 'Faculty Development Programme (FDP) on IoT, AI, Drones & Robotics — Hands-On', href: '/blog/faculty-development-programme-fdp-iot-ai-robotics' },
  { label: 'FDP Topics for Engineering Faculty: 40 Ideas by Department (2026–27)', href: '/blog/fdp-topics-for-engineering-faculty' },
  { label: 'FDP on Generative AI: Hands-On Faculty Development Programme for Colleges', href: '/blog/fdp-on-generative-ai' },
  { label: 'FDP on Robotics: Hands-On Faculty Development Programme with Robot Builds', href: '/blog/fdp-on-robotics' },
  { label: 'FDP on IoT: Hands-On Internet of Things Programme for Faculty', href: '/blog/fdp-on-internet-of-things' },
  { label: 'FDP on Drone Technology: Hands-On UAV Programme for Engineering Faculty', href: '/blog/fdp-on-drone-technology' },
  { label: 'FDP on AI for Business and Management: For MBA and Commerce Faculty', href: '/blog/fdp-on-ai-for-business-and-management' },
  { label: 'FDP on Machine Learning with Python: Practical Programme for Faculty', href: '/blog/fdp-on-machine-learning-with-python' },
  { label: 'FDP on 3D Printing and Product Design: From CAD to a Working Part', href: '/blog/fdp-on-3d-printing-and-product-design' },
  { label: 'FDP on Embedded Systems and Industry 4.0: Machine Monitoring, Hands-On', href: '/blog/fdp-on-embedded-systems-and-industry-4-0' },
  { label: 'ATAL FDP Guide: How Colleges Apply, Plan and Conduct an FDP', href: '/blog/how-to-conduct-fdp-in-college' },
  { label: 'CSR Technology Partner in India: We Build What Your CSR Project Needs', href: '/blog/csr-technology-partner-india' },
  { label: 'CSR Projects in India: 30 Technology Ideas with Schedule VII Areas', href: '/blog/csr-project-ideas-technology' },
  { label: 'Robotics Lab for Schools: CSR-Funded STEM Lab Setup, Training and Support', href: '/blog/csr-robotics-stem-lab-for-schools' },
  { label: 'CSR Projects for AI and Digital Literacy: Labs, Training and Tools', href: '/blog/csr-ai-and-digital-literacy-projects' },
  { label: 'Environmental CSR Projects with Technology: Air, Weather and Energy', href: '/blog/csr-environmental-projects-technology' },
  { label: 'CSR Water Projects: Tank, Borewell and Water Quality Monitoring', href: '/blog/csr-water-monitoring-projects' },
  { label: 'CSR Agriculture Projects: Smart Irrigation, Soil Data and Farm Tools', href: '/blog/csr-agriculture-technology-projects' },
  { label: 'CSR Healthcare Projects: Practical Technology for Clinics and Care Homes', href: '/blog/csr-healthcare-technology-projects' },
  { label: 'CSR Assistive Technology Projects for People with Disabilities', href: '/blog/csr-assistive-technology-projects' },
  { label: 'CSR Skill Development: Hands-On Training Partner for IoT, Robotics and AI', href: '/blog/csr-skill-development-training-partner' },
  { label: 'CSR Grants for Engineering Colleges: Labs and Student Projects', href: '/blog/csr-projects-for-engineering-colleges' },
  { label: 'CSR Funding for Prototypes and Innovation: What Is Allowed and How to Plan', href: '/blog/csr-funding-for-prototypes-and-innovation' },
  { label: 'CSR Waste Management Projects: Smart Bins, Segregation and Tracking', href: '/blog/csr-waste-management-projects' },
  { label: 'CSR Funding for NGOs: Project Proposal Format with an Example', href: '/blog/csr-project-proposal-format-for-ngos' },
  { label: 'CSR Project Monitoring and Impact Reporting with IoT and Dashboards', href: '/blog/csr-project-monitoring-and-impact-reporting' },
  { label: 'Prototype Case Studies: Client Builds', href: '/blog/prototype-case-studies-bangalore' },
  { label: 'Case Study: 5-Day Hands-On IoT Workshop at Coorg Institute of Technology', href: '/blog/iot-workshop-coorg-institute-of-technology' },
  { label: 'Agentic AI Workshop for Colleges & Universities: Build Real AI Agents (1–5 Days, Hands-On)', href: '/blog/agentic-ai-workshop-for-colleges' },
  { label: 'FDP on Agentic AI: 3–5 Day Hands-On Faculty Development Programme for Colleges', href: '/blog/faculty-development-programme-on-agentic-ai' },
  { label: 'Generative AI Workshop for College Students: Prompt Engineering, RAG & GenAI Apps', href: '/blog/generative-ai-workshop-for-college-students' },
  { label: 'AI Workshop for MBA & Management Students: AI Tools, No-Code Agents & Automation', href: '/blog/ai-workshop-for-mba-students' },
  { label: 'AI, IoT & Robotics Workshop for Engineering Colleges: Build Smart Robots in 3–5 Days', href: '/blog/ai-iot-robotics-workshop-for-engineering-colleges' },
  { label: '3D Printing & CAD Workshop for Engineering Students: Design, Slice and Print (1–3 Days)', href: '/blog/3d-printing-cad-workshop-for-students' },
  { label: 'Technical Workshop Organisers for Colleges in India: Hands-On Training Partner for AI, IoT & Robotics', href: '/blog/technical-workshop-organisers-for-colleges-india' },
  { label: '40+ Technical Workshop Topics for Engineering Students (2026–27): CSE, ECE, EEE, Mech & Civil', href: '/blog/technical-workshop-topics-for-engineering-students' },
  { label: 'How to Organise a Technical Workshop in College: Step-by-Step Guide for HoDs & Coordinators', href: '/blog/how-to-organise-a-technical-workshop-in-college' },
  { label: 'Hackathon & Ideathon Organisers for Colleges: AI, IoT & Hardware Hackathons on Campus', href: '/blog/hackathon-organisers-for-colleges' },
  { label: 'Value-Added Courses List for Engineering Students (CSE, ECE, Mech, Civil): 30+ Hour Hands-On Certificate Courses', href: '/blog/value-added-courses-for-engineering-colleges' },
  { label: 'Industry–Institute Collaboration for Engineering Colleges: MoU with a Hands-On Engineering Company', href: '/blog/industry-institute-collaboration-mou-engineering-colleges' },
  { label: 'Hands-On Workshops for Colleges in Bangalore & Karnataka: AI, IoT, Robotics & Drones', href: '/blog/technical-workshops-for-colleges-in-bangalore-karnataka' },
  { label: 'Hands-On Workshops for Colleges Across India: AI, Agentic AI, IoT & Robotics On Campus', href: '/blog/technical-workshops-for-colleges-across-india' },
];

export default function SitemapPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-background pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <span className="micro-label block mb-3">// SITE MAP</span>
            <h1 className="text-hero-lg font-bold text-foreground mb-4">
              All pages on WEBUILDPRO India
            </h1>
            <p className="text-muted-foreground text-base">
              Complete index of all pages, project titles and articles. Engineering projects, internships and industrial prototypes in Bangalore (also known as Bengaluru).
            </p>
          </div>

          {/* Main pages */}
          <section className="mb-10" aria-labelledby="main-pages-heading">
            <h2 id="main-pages-heading" className="font-mono font-bold text-xs tracking-widest text-accent mb-4">// MAIN PAGES</h2>
            <ul className="space-y-2">
              {mainPages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <span className="text-primary group-hover:text-primary/80">→</span>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Landing pages */}
          <section className="mb-10" aria-labelledby="landing-pages-heading">
            <h2 id="landing-pages-heading" className="font-mono font-bold text-xs tracking-widest text-accent mb-4">// POPULAR IN BANGALORE</h2>
            <ul className="space-y-2">
              {landingPages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <span className="text-primary group-hover:text-primary/80">→</span>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Branch pages + project titles */}
          <section className="mb-10" aria-labelledby="branch-pages-heading">
            <h2 id="branch-pages-heading" className="font-mono font-bold text-xs tracking-widest text-accent mb-4">// PROJECT BRANCH PAGES</h2>
            {branchPages.map((branch) => {
              const data = branchData[branch.slug];
              return (
                <div key={branch.slug} className="mb-6">
                  <Link href={branch.href} className="flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors mb-2">
                    <span className="text-primary">→</span>
                    {branch.label}
                  </Link>
                  {data?.projects && (
                    <ul className="ml-6 space-y-1">
                      {data.projects.map((project) => (
                        <li key={project.id}>
                          <Link
                            href={`${branch.href}#${project.id}`}
                            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {project.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </section>

          {/* ECE sub-category pages */}
          <section className="mb-10" aria-labelledby="ece-subcats-heading">
            <h2 id="ece-subcats-heading" className="font-mono font-bold text-xs tracking-widest text-accent mb-4">// ECE SUB-CATEGORY PAGES (MICRO-KEYWORD LANDING PAGES)</h2>
            <ul className="space-y-2">
              {eceSubCategories.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <span className="text-primary group-hover:text-primary/80">→</span>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* CSE sub-category pages */}
          <section className="mb-10" aria-labelledby="cse-subcats-heading">
            <h2 id="cse-subcats-heading" className="font-mono font-bold text-xs tracking-widest text-accent mb-4">// CSE SUB-CATEGORY PAGES</h2>
            <ul className="space-y-2">
              {cseSubCategories.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <span className="text-primary group-hover:text-primary/80">→</span>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Mechanical sub-category pages */}
          <section className="mb-10" aria-labelledby="mechanical-subcats-heading">
            <h2 id="mechanical-subcats-heading" className="font-mono font-bold text-xs tracking-widest text-accent mb-4">// MECHANICAL SUB-CATEGORY PAGES</h2>
            <ul className="space-y-2">
              {mechanicalSubCategories.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <span className="text-primary group-hover:text-primary/80">→</span>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* EEE sub-category pages */}
          <section className="mb-10" aria-labelledby="eee-subcats-heading">
            <h2 id="eee-subcats-heading" className="font-mono font-bold text-xs tracking-widest text-accent mb-4">// EEE SUB-CATEGORY PAGES</h2>
            <ul className="space-y-2">
              {eeeSubCategories.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <span className="text-primary group-hover:text-primary/80">→</span>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Project list pages */}
          <section className="mb-10" aria-labelledby="project-list-pages-heading">
            <h2 id="project-list-pages-heading" className="font-mono font-bold text-xs tracking-widest text-accent mb-4">// PROJECT LIST PAGES (PRINTABLE PDF)</h2>
            <ul className="space-y-2">
              {projectListPages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <span className="text-primary group-hover:text-primary/80">→</span>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Blog articles */}
          <section className="mb-10" aria-labelledby="blog-pages-heading">
            <h2 id="blog-pages-heading" className="font-mono font-bold text-xs tracking-widest text-accent mb-4">// BLOG ARTICLES</h2>
            <ul className="space-y-2">
              {blogArticles.map((article) => (
                <li key={article.href}>
                  <Link href={article.href} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <span className="text-primary group-hover:text-primary/80">→</span>
                    {article.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
      <LazyPageExtras />
    </>
  );
}
