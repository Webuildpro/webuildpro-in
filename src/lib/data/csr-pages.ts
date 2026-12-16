import type { IndustrialArticleData } from './industrial-pages';

/**
 * CSR cluster (added 2026-12-16): pages for CSR heads, NGOs/trusts and colleges looking for a technology partner.
 * Position: WEBUILDPRO designs, builds, installs and trains as a paid technology partner (vendor). It is NOT a
 * CSR-1 implementing agency and has no completed CSR project to claim yet. Do not write otherwise without proof.
 * Rules checked 2026-12-16 against the MCA CSR FAQs and Schedule VII; link to them rather than giving legal advice.
 */
const D = '2026-12-16';
const IMG = (id: string) => `/images/industrial/${id}-800.webp`;
const I = {
  lab: { src: IMG('154b9d489-1788087013543'), alt: 'Engineering lab with automated rigs and a robotic arm', caption: 'Engineering lab with automated rigs and a robotic arm.' },
  boards: { src: IMG('1cf73093f-1784552159557'), alt: 'Electronics workbench with development boards and a schematic on screen', caption: 'Development boards and a schematic on an electronics workbench.' },
  arm: { src: IMG('1e68218a1-1788087015129'), alt: 'Robotic arm on a workbench in a workshop', caption: 'Robotic arm on a workbench.' },
  bench: { src: IMG('1a009f90c-1765197239094'), alt: 'Engineers assembling an electronics prototype on a lab bench', caption: 'Assembling an electronics prototype on a lab bench.' },
  printer: { src: IMG('19ad06f89-1777065811253'), alt: 'FDM 3D printer printing a prototype part', caption: 'FDM 3D printer printing a prototype part.' },
};
const FAQ = 'https://iepf.gov.in/content/csr/global/master/home/helpandfaqs.html';
const S7 = 'https://ca2013.com/schedule/schedule7-3/';
const WHO = 'CSR heads and CSR committees, NGOs, trusts, Section 8 companies, foundations, schools and colleges who have a CSR project in mind and need a team to design, build, install and support the technology.';
const REL = [
  ['csr-technology-partner-india', 'CSR Technology Partner in India'],
  ['csr-project-ideas-technology', 'CSR Project Ideas Using Technology'],
  ['csr-robotics-stem-lab-for-schools', 'CSR Robotics & STEM Labs'],
  ['csr-ai-and-digital-literacy-projects', 'CSR AI & Digital Literacy'],
  ['csr-environmental-projects-technology', 'CSR Environmental Projects'],
  ['csr-water-monitoring-projects', 'CSR Water Projects'],
  ['csr-agriculture-technology-projects', 'CSR Agriculture Projects'],
  ['csr-healthcare-technology-projects', 'CSR Healthcare Projects'],
  ['csr-assistive-technology-projects', 'CSR Assistive Technology'],
  ['csr-skill-development-training-partner', 'CSR Skill Development'],
  ['csr-projects-for-engineering-colleges', 'CSR for Engineering Colleges'],
  ['csr-funding-for-prototypes-and-innovation', 'CSR Funding for Prototypes'],
  ['csr-waste-management-projects', 'CSR Waste Management'],
  ['csr-project-proposal-format-for-ngos', 'CSR Proposal Format for NGOs'],
  ['csr-project-monitoring-and-impact-reporting', 'CSR Monitoring & Reporting'],
  ['prototype-case-studies-bangalore', 'Prototype Case Studies'],
];
const ROLE = `
## Who does what

| Role | Responsibility |
| --- | --- |
| Company | Approves the project and funds it under its CSR policy |
| NGO, trust or Section 8 company | Implements it with the community, where the company works through an agency |
| WEBUILDPRO | Designs, builds, installs and supports the technology, and trains the users |

We work as a paid technology partner, hired by the company or by its implementing agency. We are not a CSR-1 registered implementing agency and we do not provide funding. Whether a project qualifies as CSR is decided by the company's board and CSR committee. The [MCA's CSR FAQs](${FAQ}) explain the rules.
`.trim();
type P = { slug: string; title: string; seo: string; desc: string; intro: string; crumb: string; tags: string[]; img: (typeof I)[keyof typeof I]; body: string; faqs: [string, string][]; role?: boolean };
const page = (p: P): IndustrialArticleData => ({
  slug: p.slug, title: p.title, seoTitle: p.seo, description: p.desc, intro: p.intro, whoFor: WHO, breadcrumb: p.crumb,
  serviceName: p.crumb, formService: 'CSR Project', datePublished: D, dateModified: D, readTime: '5 min read',
  tags: ['CSR', 'CSR Project', ...p.tags], images: [p.img, I.lab],
  content: `[[cta:csr]]\n\n${p.body.trim()}${p.role === false ? '' : `\n\n${ROLE}`}`,
  faqs: p.faqs.map(([q, a]) => ({ q, a })),
  related: REL.filter(([s]) => s !== p.slug).map(([s, label]) => ({ href: `/blog/${s}`, label })),
});

export const csrPages: IndustrialArticleData[] = [
  page({
    slug: 'csr-technology-partner-india', title: 'CSR Technology Partner in India: We Build What Your CSR Project Needs', seo: 'CSR Technology Partner in India | Design, Build, Train',
    desc: 'Looking for a technology partner for a CSR project? WEBUILDPRO designs, builds and installs labs, monitoring systems, devices and training for companies, NGOs and foundations across India.',
    intro: 'Companies have the CSR budget. NGOs know the community. What is often missing is the team that can build the technology and keep it working. WEBUILDPRO fills that gap: design, electronics, 3D printing, software, installation and training from one engineering team.',
    crumb: 'CSR Technology Partner', tags: ['CSR Partner', 'NGO', 'Technology Partner'], img: I.bench, role: false,
    body: `
## What we can build for a CSR project

| Area | Examples |
| --- | --- |
| Education | [Robotics and STEM labs](/blog/csr-robotics-stem-lab-for-schools), [AI and digital literacy](/blog/csr-ai-and-digital-literacy-projects) |
| Environment | [Air, weather and energy monitoring](/blog/csr-environmental-projects-technology), [waste systems](/blog/csr-waste-management-projects) |
| Water | [Tank level and water quality monitoring](/blog/csr-water-monitoring-projects) |
| Agriculture | [Soil monitoring and irrigation control](/blog/csr-agriculture-technology-projects) |
| Health and inclusion | [Support devices](/blog/csr-healthcare-technology-projects), [assistive technology](/blog/csr-assistive-technology-projects) |
| Skills | [Hands-on training programmes](/blog/csr-skill-development-training-partner) |

${ROLE}

[[cta:csr-mid]]

## Who can be a CSR implementing agency?

A company can carry out CSR directly, or through an eligible agency. Under Rule 4(1), agencies include Section 8 companies, registered public trusts, registered societies and certain statutory or government-established bodies. Independent ones need at least three years' track record in similar work. Agencies must register with the MCA through Form CSR-1, and tax registration under sections 12A and 80G applies to most of them.

An ordinary private company like ours is not on that list. That is why we work as the technology vendor, under a normal contract and invoice.

## How a project runs

- **Understand:** the problem, location, users, power, network and who will maintain it
- **Design:** a written plan, drawings, quantity list and a fixed quote
- **Pilot:** one working unit or one site first
- **Build and install:** with testing at each location
- **Train:** users and one local person responsible for upkeep
- **Support:** an agreed period for repairs and updates

## Ask any technology partner these questions

- Who repairs it after the launch photos are taken?
- Can it work without stable internet or power?
- Which parts can be bought locally?
- Who owns the design, code and data?
- What happens if usage is low after three months?

Ask us too. We would rather answer them before the project starts.`,
    faqs: [['Is WEBUILDPRO a CSR implementing agency?', 'No. We are a technology partner. We are hired by the company or by its eligible implementing agency to build, install and support the technology.'], ['Do you provide CSR funds?', 'No. The funding comes from the company’s CSR budget. We deliver the technical work.'], ['Do you work with NGOs outside Bangalore?', 'Yes. Our lab is in Bangalore and we can plan delivery and installation across India.']],
  }),
  page({
    slug: 'csr-project-ideas-technology', title: 'CSR Projects in India: 30 Technology Ideas with Schedule VII Areas', seo: 'CSR Projects in India: 30 Technology Project Ideas',
    desc: 'CSR projects that use technology: 30 practical ideas for Indian companies and NGOs in education, water, environment, agriculture, health and inclusion, linked to Schedule VII areas.',
    intro: 'Looking for a CSR project that is useful, measurable and not another one-day event? Here are 30 ideas where technology does real work. WEBUILDPRO can design and build them with your company or NGO.',
    crumb: 'CSR Project Ideas', tags: ['CSR Project Ideas', 'Schedule VII', 'NGO'], img: I.boards,
    body: `
## Education and skills

Related area: promoting education and vocational skills, Schedule VII item (ii).

- Robotics lab in a government school
- Mobile STEM van with working kits
- AI awareness sessions for rural colleges
- Offline digital library for schools with poor internet
- Electronics repair training for young people
- Drone and IoT training for diploma students

## Water and sanitation

Related areas: safe drinking water (i) and water quality (iv).

- Water level monitoring in village tanks
- Water quality checks at community filters
- Leak alerts for school and hostel tanks
- Borewell pump monitoring
- Toilet maintenance alerts in public schools

## Environment and energy

Related area: environmental sustainability, item (iv).

- Air quality display near schools
- Community weather station
- Solar lighting with fault alerts
- Solar panel cleaning for public buildings
- Energy monitoring in schools
- Segregated smart bins

## Agriculture and rural development

Related areas: livelihood (ii), conservation of natural resources (iv) and rural development (x).

- Soil moisture based irrigation
- Farm weather alerts
- Shared sprayer drone demonstration
- Safer tools for coconut and tree harvesting
- Storage temperature monitoring for farmer groups

[[cta:csr-mid]]

## Health, inclusion and safety

Related areas: healthcare (i), support for people with disabilities (ii) and disaster management (xii).

- Smart cane or obstacle alert for people with low vision
- Medicine reminder devices for old age homes
- Gas and smoke alarms in community kitchens
- Fall alert for senior care homes
- Low-cost communication switch boards
- Flood or water level warning
- Driver drowsiness alert for community transport
- Queue display for public health centres

## How to choose one

| Check | Good sign | Warning sign |
| --- | --- | --- |
| Need | The community asked for it | Only the sponsor wants it |
| Upkeep | A named local person | "The NGO will manage" |
| Measure | A number you can track monthly | Only photos |
| Scale | One pilot works first | 50 sites on day one |

The areas above are a guide based on [Schedule VII](${S7}). Your CSR committee decides if a specific project qualifies.`,
    faqs: [['Which CSR projects use technology best?', 'Those with something to measure or a skill to teach, such as water monitoring, school labs, air quality and irrigation.'], ['Can a technology project qualify as CSR?', 'The technology itself does not decide it. The activity must fall within Schedule VII and the company’s CSR policy.'], ['Can you help us shape an idea?', 'Yes. Share the location, the problem and the rough number of users, and we will suggest a practical design.']],
  }),
  page({
    slug: 'csr-robotics-stem-lab-for-schools', title: 'Robotics Lab for Schools: CSR-Funded STEM Lab Setup, Training and Support', seo: 'Robotics Lab for Schools | CSR STEM Lab Setup',
    desc: 'Set up robotics and STEM labs in schools through CSR. WEBUILDPRO plans the lab, builds custom kits, trains teachers and supports the school after launch.',
    intro: 'A robotics lab for schools succeeds when children are still using it a year later. WEBUILDPRO helps companies and NGOs plan that from the start, with sturdy kits, trained teachers and a support plan, not only a ribbon-cutting.',
    crumb: 'CSR Robotics & STEM Lab', tags: ['STEM Lab', 'Robotics Lab', 'School CSR', 'Education'], img: I.arm,
    body: `
## Why donated labs stop working

- No teacher was trained, or the trained teacher was transferred
- Small parts got lost and nobody could replace them
- The room stays locked so that nothing breaks
- The kit does not match what children learn in class

We plan for these four problems before we choose any equipment.

## What a school lab can include

| Age group | What children build |
| --- | --- |
| Classes 5–6 | Simple circuits, switches, light and sound |
| Classes 7–8 | Moving machines, basic sensors, block coding |
| Classes 9–10 | Line-following robot, weather station, smart bin |
| Classes 11–12 | IoT projects, 3D design, AI basics |

## Teacher training is the real project

We train at least two teachers for each school, so one transfer does not end the programme. They practise running a session, finding faults and replacing parts. Each activity has a one-page guide with clear pictures.

[[cta:csr-mid]]

## What to fund, in order

- **First:** a secure room, power points, storage boxes and tables
- **Second:** kits that survive many hands
- **Third:** teacher training and visits for the first year
- **Last:** expensive items such as a 3D printer, once the basics are in use

## What to measure

Track sessions held each month, children who built something, share of girls taking part, parts replaced and teachers able to run a session alone. These tell you far more than the number of kits handed over.

## Start with one school

Run one pilot for a term. Fix what went wrong, then repeat it. It is slower to announce and much better to scale.`,
    faqs: [['Can CSR funds be used for a school STEM lab?', 'Promoting education is a Schedule VII activity. The company’s CSR committee decides on the specific project and how it is implemented.'], ['Do you train government school teachers?', 'We can include teacher training in the project plan, in coordination with the school and the NGO.'], ['Can you build custom robotics kits?', 'Yes. We design and build project kits to suit the age group and syllabus.']],
  }),
  page({
    slug: 'csr-ai-and-digital-literacy-projects', title: 'CSR Projects for AI and Digital Literacy: Labs, Training and Tools', seo: 'CSR AI & Digital Literacy Projects | Training Partner',
    desc: 'Plan a CSR project on AI and digital literacy for schools, colleges, women’s groups and rural youth, with practical modules, offline options and clear outcome measures.',
    intro: 'Giving a community ten computers is not digital literacy. Being able to fill in a form safely, spot a scam or use AI to learn is. WEBUILDPRO designs hands-on modules and the set-up to run them.',
    crumb: 'CSR AI & Digital Literacy', tags: ['AI', 'Digital Literacy', 'Education CSR'], img: I.boards,
    body: `
## Four groups, four different programmes

| Group | What they need first |
| --- | --- |
| School students | Safe internet use, search, creating and not only watching |
| College students | AI tools, coding basics, a portfolio project |
| Women's groups and small businesses | Payments, messaging, records, fraud safety |
| Teachers | Lesson preparation, offline content, managing devices |

One common syllabus for everybody is the most frequent mistake.

## A six-week starter plan

- **Weeks 1–2:** device basics, passwords, forms and safety
- **Weeks 3–4:** documents, spreadsheets and useful public services
- **Week 5:** using AI assistants, and checking what they say
- **Week 6:** one real task finished by each learner

## Teaching AI honestly

We teach what AI gets wrong as early as what it gets right. Learners practise checking an answer, keeping personal details private and recognising fake voices and images. For a first-time user, that protection matters as much as the skill.

[[cta:csr-mid]]

## When the internet is weak

Plan for it. Content can sit on a small local server in the room, so learners open lessons over Wi-Fi without using the internet. Devices can be charged in a locked cabinet with a simple register.

## What to measure

Count tasks people can do without help, not certificates. For example: send a document, spot three fake messages, build a simple budget, or ask an AI tool a question and verify the answer. Test once at the start and again at the end.`,
    faqs: [['Can an AI training programme be a CSR project?', 'Education and vocational skills are Schedule VII activities. The CSR committee decides on the specific programme.'], ['Can training be in a local language?', 'Yes, this should be planned from the start with a local trainer or NGO team.'], ['Do you supply computers?', 'We are project builders, not an equipment dealer. We can specify what is needed and set up the learning system.']],
  }),
  page({
    slug: 'csr-environmental-projects-technology', title: 'Environmental CSR Projects with Technology: Air, Weather and Energy', seo: 'Environmental CSR Projects Using Technology | India',
    desc: 'Technology-led environmental CSR projects: air quality monitoring, weather stations, solar and energy monitoring, and tree survival tracking, with realistic limits and measures.',
    intro: 'Tree planting days are easy to photograph and hard to measure. Technology lets an environmental CSR project show what changed. WEBUILDPRO builds monitoring systems that collect this data and make it easy to understand.',
    crumb: 'Environmental CSR Projects', tags: ['Environment CSR', 'Air Quality', 'Solar', 'Sustainability'], img: I.boards,
    body: `
## Project options

### Air quality display for schools and junctions

A weatherproof unit measures dust and gases and shows a simple colour level. The display matters as much as the sensor: children and parents need to know what a red reading means for that day.

### Community weather station

Rainfall, wind, temperature and humidity, shared with farmers and schools. It doubles as a science teaching tool.

### Solar health monitoring

Many donated solar systems fail quietly. A small monitor shows when a panel or battery stops performing, so someone can fix it. Panels in dusty areas can also use a cleaning system.

### Energy monitoring in public buildings

Meters on main circuits show where power is wasted. Schools can turn it into a student-run savings challenge.

### Tree survival tracking

Each sapling gets a tag and a location. Volunteers record its condition every quarter, and the sponsor sees survival, not just the number planted.

[[cta:csr-mid]]

## Be honest about low-cost sensors

Low-cost air sensors are good for awareness and for spotting trends. They are not a replacement for certified reference stations, and their readings should not be used for legal or regulatory claims. We say this in the project document so nobody is embarrassed later.

## What to measure

| Project | Useful measure |
| --- | --- |
| Air quality | Days with valid data, actions taken on poor days |
| Solar | Units generated, hours of failure |
| Energy | Use compared with the same month last year |
| Trees | Survival after 12 and 24 months |

## One important limit

An activity a company must do by law, such as controlling pollution from its own plant, cannot be counted as CSR. Keep the project separate from your compliance work.`,
    faqs: [['Which Schedule VII item covers the environment?', 'Item (iv) covers environmental sustainability, ecological balance, conservation and the quality of soil, air and water.'], ['Can a company count its own pollution control as CSR?', 'No. Activities done to meet a legal obligation are not CSR.'], ['How long do outdoor sensors last?', 'It depends on the sensor and location. Plan for cleaning, calibration and replacement from the first year.']],
  }),
  page({
    slug: 'csr-water-monitoring-projects', title: 'CSR Water Projects: Tank, Borewell and Water Quality Monitoring', seo: 'CSR Water Projects | IoT Water Monitoring Partner',
    desc: 'IoT-based CSR water projects for villages, schools and hostels: tank level alerts, pump control, leak detection and water quality monitoring, with maintenance planned in.',
    intro: 'A water filter that stopped working three months ago helps nobody, and often nobody reports it. WEBUILDPRO builds monitoring systems that tell the right person when a water system needs attention.',
    crumb: 'CSR Water Projects', tags: ['Water CSR', 'IoT', 'Water Quality', 'Rural Development'], img: I.bench,
    body: `
## Four problems worth solving

| Problem | System | Who gets the alert |
| --- | --- | --- |
| Tank overflows or runs dry | Level sensor with pump control | Pump operator |
| Filter stops working | Flow and status monitor | NGO technician |
| Hidden leak | Night-time flow check | School or hostel in-charge |
| Doubt about quality | Basic sensor readings and a lab test schedule | Village water committee |

## What sensors can and cannot tell you

Simple sensors can track things like dissolved solids, acidity, cloudiness and temperature. They **cannot** confirm that water is safe to drink. Bacteria, fluoride and arsenic need proper laboratory or field tests. A responsible project uses sensors to watch for change, and lab tests to judge safety.

## Design for a village, not a demo table

- Battery or solar backup for power cuts
- Mobile network or long-range radio where there is no Wi-Fi
- Sealed boxes, safe from insects, rain and curious hands
- Phone calls or SMS, not only an app
- Manual control that still works if the electronics fail

[[cta:csr-mid]]

## A sensible pilot

Choose three sites: one easy, one average and one difficult. Run them for three months, including some bad weather. The difficult site will teach you what to change before you pay for thirty.

## What to measure

- Days the water point worked
- Time from fault to repair
- Overflow hours avoided
- Lab tests done on schedule

Time to repair is usually the number that improves people's lives most.`,
    faqs: [['Can IoT sensors prove water is safe to drink?', 'No. They show changes in some properties. Safety needs laboratory or approved field testing.'], ['Will the system work without Wi-Fi?', 'It can be designed to use a mobile network or long-range radio, after checking the site.'], ['Who maintains the system?', 'We recommend a named local person, trained during installation, with an agreed support period from our team.']],
  }),
  page({
    slug: 'csr-agriculture-technology-projects', title: 'CSR Agriculture Projects: Smart Irrigation, Soil Data and Farm Tools', seo: 'CSR Agriculture Projects Using Technology | India',
    desc: 'Technology-based CSR projects for farmers: soil moisture irrigation, farm weather alerts, safer harvesting tools and shared equipment models that farmers can maintain.',
    intro: 'Farmers do not need another app. They need to know when to water, when rain is coming and how to do risky work more safely. WEBUILDPRO builds practical farm technology, including a drone arm for coconut cutting for a company in Bengaluru.',
    crumb: 'CSR Agriculture Projects', tags: ['Agriculture CSR', 'Smart Irrigation', 'Farm Technology'], img: I.lab,
    body: `
## Ideas that suit a farmer group

### Irrigation based on soil moisture

A sensor in the root zone tells the pump when to run. Start with demonstration plots, where farmers compare it with their usual method on the same crop.

### Local weather and disease-risk alerts

One station can serve several nearby farms. Short voice messages in the local language reach more people than charts.

### Safer tree harvesting

Climbing for coconut and areca is dangerous and skilled climbers are hard to find. We built an arm for coconut cutting that works with an agricultural drone for CADOpt Technologies. [See the case study](/blog/prototype-case-studies-bangalore).

### Seed sowing and field robots

Small rovers can demonstrate row sowing and soil checks. At this stage they suit training centres and trials, not large farms.

### Storage monitoring

Temperature and humidity alerts help farmer groups protect stored seed, onions or grain.

[[cta:csr-mid]]

## Who owns the equipment?

Decide this first. A shared model often works best: a farmer producer organisation or self-help group holds the equipment, books its use and collects a small maintenance fee. Where CSR money creates a capital asset, the rules limit who may own it, so confirm ownership with the company's CSR team.

## Why pilots fail in the field

- Wires cut during ploughing
- Sensors placed too shallow
- Mobile signal that disappears after rain
- A dashboard only the engineer understands

We plan buried cable routes, sensor depth, signal checks and simple alerts before installation.

## What to measure

Track water used per acre, pump hours, labour hours saved, crop loss and the number of farmers still using the system after one season. The last one tells the truth.`,
    faqs: [['Can a farm technology project be CSR?', 'Livelihood, conservation of natural resources and rural development appear in Schedule VII. The CSR committee decides on each project.'], ['Can farmers repair the system themselves?', 'We design for simple repair, with replaceable parts and training for a local person.'], ['Do you build drones for farmer groups?', 'We can build drone-based prototypes. Flying them must follow the Drone Rules and any permissions that apply.']],
  }),
  page({
    slug: 'csr-healthcare-technology-projects', title: 'CSR Healthcare Projects: Practical Technology for Clinics and Care Homes', seo: 'CSR Healthcare Technology Projects | India',
    desc: 'Non-clinical healthcare technology for CSR projects: queue displays, medicine reminders, cold storage alerts, fall alerts and air quality, with clear safety limits.',
    intro: 'Healthcare CSR does not always need a costly machine. Shorter queues, working refrigerators and timely reminders also help patients. WEBUILDPRO builds these support systems for clinics, care homes and NGOs.',
    crumb: 'CSR Healthcare Projects', tags: ['Healthcare CSR', 'IoT', 'Elder Care'], img: I.bench,
    body: `
## Where simple technology helps

| Place | Problem | What we can build |
| --- | --- | --- |
| Primary health centre | Long, confusing queues | Token system with a display and voice call |
| Medicine store | Refrigerator fails overnight | Temperature alert by phone |
| Old age home | Missed medicines | Reminder box with a caregiver alert |
| Care home | A fall goes unnoticed | Help button or fall alert |
| Community kitchen | Gas leak | Gas alarm with exhaust control |
| Waiting area | Poor ventilation | Air quality display |

## Our safety line

We build support systems. We do not build devices that diagnose, treat or make medical decisions. Medical devices in India come under their own regulations and need the right approvals. If your idea crosses that line, we will tell you, and the project will need a qualified medical device partner.

## Design with nurses and caregivers

The person who uses the system at 2 a.m. should help design it. We ask them three things: what do you do now, what goes wrong, and what would annoy you? Too many false alarms, and any alert gets switched off.

[[cta:csr-mid]]

## Patient privacy

Collect only what the system needs. A token display can show a number and not a name. A reminder box does not need a full medical history. Decide in writing who can see the data and when it is deleted.

## What to measure

- Average waiting time
- Hours the refrigerator stayed in range
- Reminders acknowledged
- Response time to a help call
- False alarms per week

Review the last one often. It decides whether the staff will trust the system.`,
    faqs: [['Do you make certified medical devices?', 'No. We build non-clinical support systems such as queues, reminders and monitoring alerts.'], ['Can healthcare be a CSR activity?', 'Promoting healthcare, including preventive healthcare, is in Schedule VII item (i).'], ['Can you work with a government health centre?', 'Yes, where the NGO or company has the required permission from the health authority.']],
  }),
  page({
    slug: 'csr-assistive-technology-projects', title: 'CSR Assistive Technology Projects for People with Disabilities', seo: 'CSR Assistive Technology Projects | Disability Support',
    desc: 'Build assistive technology through CSR: obstacle alerts, communication switches, adapted controls and 3D-printed aids, designed with users and fitted individually.',
    intro: 'A small custom switch can let a person turn on a light, call for help or use a computer. Products like this are often hard to find or costly to adapt. WEBUILDPRO designs and builds them with the people who will use them.',
    crumb: 'CSR Assistive Technology', tags: ['Assistive Technology', 'Disability CSR', '3D Printing', 'Inclusion'], img: I.printer,
    body: `
## What can be built

- Large or light-touch switches for lamps, fans and call bells
- Obstacle alerts for a cane or wheelchair
- 3D-printed grips for spoons, pens and tools
- Picture and voice boards for people who cannot speak
- Vibration or light alerts for a doorbell or alarm
- Voice or phone control for a room
- Adapted joysticks and keyboard holders

We have already built [app-controlled room hardware](/blog/prototype-case-studies-bangalore) for a company in Dubai. The same skills, such as enclosures, electronics and app control, apply to accessible rooms.

## Nothing about the user without the user

The most common failure in this field is a clever device that the person did not ask for. We begin by watching the daily task, then test a rough version within days. If the user prefers the rough one, we learn from it.

## Measure, print, adjust

3D printing suits assistive aids because hands, chairs and habits differ. The first print is a fitting. The second is a correction. The third is usually the one that gets used.

[[cta:csr-mid]]

## How to plan a programme

| Stage | What happens |
| --- | --- |
| Listen | Meet 10–15 users with the NGO and a therapist |
| Choose | Pick three needs that repeat |
| Prototype | Build and test each with two or three users |
| Fit | Produce small batches with individual adjustment |
| Follow up | Visit after 30 and 90 days |

## Safety and professional advice

Aids that affect posture, walking or body support need guidance from a qualified therapist or prosthetics professional. We build to their advice. We do not replace it.

## What to measure

The right question is simple: is the person still using it after 90 days, and what can they now do alone?`,
    faqs: [['Can you make a custom device for one person?', 'Yes. A single fitted device is possible, and it is often how a larger programme begins.'], ['Is assistive technology covered under CSR?', 'Schedule VII includes education and skills for differently abled people and healthcare. The CSR committee decides on the project.'], ['Do you work with special schools?', 'We can, along with the school, its therapists and the NGO.']],
  }),
  page({
    slug: 'csr-skill-development-training-partner', title: 'CSR Skill Development: Hands-On Training Partner for IoT, Robotics and AI', seo: 'CSR Skill Development Training Partner | IoT, AI, Robotics',
    desc: 'A technical training partner for CSR skill development: hands-on IoT, electronics, robotics, 3D printing and AI programmes for students, diploma holders and rural youth.',
    intro: 'A skills programme should end with something the learner can show an employer. WEBUILDPRO runs hands-on training where each team builds, tests and presents a working project.',
    crumb: 'CSR Skill Development', tags: ['Skill Development', 'Training Partner', 'Vocational Skills', 'Youth'], img: I.boards,
    body: `
## Tracks we can run

| Track | Good for | Learners finish with |
| --- | --- | --- |
| Electronics and repair basics | School leavers, ITI students | A tested circuit and repair skills |
| IoT | Diploma and engineering students | A live monitoring device |
| Robotics | Engineering and diploma students | A working robot |
| 3D design and printing | Design and mechanical students | A measured, printed part |
| Python and AI | Graduates in any stream | A small working application |

## What makes training useful for jobs

- **Small teams.** Two to five people with one kit, so nobody only watches.
- **Fault-finding.** We break circuits on purpose. Employers value people who can find a problem.
- **Explaining the work.** Each learner presents the project and answers questions.
- **A portfolio.** Photos, a short video and a one-page project note.

## Proof of our training style

In September 2026 our engineers ran a 5-day hands-on IoT workshop at Coorg Institute of Technology, where students built more than five working projects. [See the photos and videos](/blog/iot-workshop-coorg-institute-of-technology). That was a college workshop, not a CSR project, but it shows how we teach.

[[cta:csr-mid]]

## Choosing learners fairly

Publish simple rules: who can apply, how they are selected and what it costs them. Reserve places for women and first-generation learners if that is the goal, and help with travel. Distance is often the reason people leave.

## What we do not promise

We do not promise jobs. We can help learners build skill and proof of work, and the company or NGO can invite local employers to the final demo.

## What to measure

Track attendance, projects completed, learners who can repeat the task alone, and what they are doing after three and six months. Certificates issued should be the last number in the report.`,
    faqs: [['Do you give government-recognised certificates?', 'We give participation certificates. If your programme needs a recognised qualification, plan it with an approved awarding body.'], ['Can training happen at our location?', 'Yes. We can train at your site, a college or an NGO centre, or at our lab in Peenya, Bangalore.'], ['Can training for our own employees count as CSR?', 'No. Activities that benefit the company’s own employees are not CSR.']],
  }),
  page({
    slug: 'csr-projects-for-engineering-colleges', title: 'CSR Grants for Engineering Colleges: Labs and Student Projects', seo: 'CSR Grants for Engineering Colleges & Student Projects',
    desc: 'How engineering colleges can approach companies for CSR support for labs, student projects and community innovation, what to write in the request and how a technology partner helps.',
    intro: 'Companies rarely fund "lab modernisation". They may fund a lab that trains rural students, or student teams that solve a local problem. WEBUILDPRO helps colleges turn a need into a project a CSR team can understand, then builds the technical part.',
    crumb: 'CSR for Engineering Colleges', tags: ['Engineering College', 'CSR Grants', 'Student Projects', 'Innovation Lab'], img: I.lab,
    body: `
## What colleges can propose

- An IoT or robotics lab that is also open to nearby schools and diploma students
- Student projects that solve a named community problem
- A training programme for unemployed graduates
- A water, air or energy monitoring network run by students
- An assistive devices studio working with a special school

## Change the way you ask

| Weak request | Stronger request |
| --- | --- |
| "We need 20 lakhs for a robotics lab" | "120 students from four rural colleges will each complete a 60-hour programme" |
| "Please sponsor final year projects" | "12 teams will build and test devices for three partner villages" |
| "Funds needed for equipment" | "Equipment list, users, timetable and upkeep plan attached" |

The figures are examples. The change is in who benefits.

[[cta:csr-mid]]

## CSR grants for student projects

A student project gets more interesting to a CSR team when there is a real user outside the college. Ask each team to show:

- Who has the problem, with a name and a place
- What they use today
- What the team will build and test
- Who will keep it after the students graduate

Students must do their own academic work. We can provide mentoring, lab access, components planning and fabrication support.

## Can the college receive CSR money?

It depends on how the college is set up. If it acts as an implementing agency, its trust, society or Section 8 company must meet the eligibility rules and hold a CSR-1 registration. Ask your finance office and the company's CSR team before you submit the request.

Schedule VII also has a separate item for contributions to certain public-funded universities, IITs and national research bodies.

## Your first month

- **Week 1:** choose one need and one community partner
- **Week 2:** confirm eligibility and documents
- **Week 3:** write two pages, with a technical plan from us
- **Week 4:** send it to ten companies with offices or plants nearby

Nearby companies are the best start, because the rules ask companies to give preference to the local areas where they operate.`,
    faqs: [['Can a private engineering college get CSR funds?', 'Possibly, if the project fits Schedule VII and the receiving entity meets the eligibility rules. Confirm this with the company’s CSR team.'], ['Can CSR pay for final year projects?', 'It is stronger to propose a community innovation programme with clear users, not general project sponsorship.'], ['Will you write the technical part of the proposal?', 'Yes. We can prepare the technical plan, quantity list and timeline for the work we would deliver.']],
  }),
  page({
    slug: 'csr-funding-for-prototypes-and-innovation', title: 'CSR Funding for Prototypes and Innovation: What Is Allowed and How to Plan', seo: 'CSR Funding for Prototypes & Innovation | Rules',
    desc: 'Can CSR money fund a prototype? A plain guide to Schedule VII item (ix), incubators, community prototypes and what does not qualify, plus how WEBUILDPRO helps build them.',
    intro: 'Founders, students and NGOs often ask if CSR can pay for a prototype. Sometimes it can, but not for every idea. Here is the plain answer, and how WEBUILDPRO can help you build the prototype when the route is clear.',
    crumb: 'CSR Funding for Prototypes', tags: ['Prototype', 'Innovation', 'Incubator', 'Schedule VII'], img: I.printer,
    body: `
## The short answer

CSR is not startup investment. A company cannot simply give CSR money to a private business to develop its own product. There are two routes worth checking.

## Route 1: incubators and research bodies

Schedule VII item (ix) covers contributions to incubators or research and development projects in science, technology, engineering and medicine. The important condition is that they are funded by the Central or State Government, a public sector undertaking or one of their agencies. It also covers certain public-funded universities, IITs, national laboratories and research bodies.

So a startup usually approaches a recognised incubator, and the incubator decides how its programmes support founders.

## Route 2: a prototype inside a community project

Here the project serves a Schedule VII purpose, such as safe water or support for people with disabilities, and the prototype is one part of delivering it. The community is the beneficiary, not the builder.

| Likely to raise questions | Easier to explain |
| --- | --- |
| "Fund my product" | "Build and test 20 units in five schools" |
| Company keeps all the benefit | Community uses the result |
| No user identified | NGO partner and users named |
| Sold back to the sponsor | Separate from the sponsor's business |

[[cta:csr-mid]]

## What does not count as CSR

The official FAQs exclude activities in the company's normal course of business, activities that mainly benefit its employees, sponsorship for marketing benefit and work done to meet a legal duty. Check each one early.

## Budget the stages, not only the gadget

- Field study with users
- First working prototype
- Field trial and corrections
- Small batch
- Training and spares
- Independent review, if required

Leaving out the second version is the usual budgeting error. First prototypes exist to be corrected.

## Settle ownership in writing

Agree who owns the design, code, data and devices before work starts. An open design may suit a public-benefit project. A founder may want something different. Both are possible only if it is agreed early.

Read the [current Schedule VII text](${S7}) and take advice from a company secretary or chartered accountant for your case.`,
    faqs: [['Can a startup receive CSR funds directly?', 'A private startup is generally not an eligible CSR implementing agency. Recognised incubators under Schedule VII item (ix) are the usual route to explore.'], ['Can an NGO hire a company to build a prototype?', 'An implementing agency can buy services it needs for an approved project, following its own purchase process and the agreement with the funder.'], ['Can you build the prototype once funding is approved?', 'Yes. We handle mechanical design, 3D printing, electronics and software under a normal contract.']],
  }),
  page({
    slug: 'csr-waste-management-projects', title: 'CSR Waste Management Projects: Smart Bins, Segregation and Tracking', seo: 'CSR Waste Management Projects | Smart Technology',
    desc: 'CSR waste management projects that go beyond donating bins: fill-level alerts, segregation support, collection tracking and school programmes with measurable results.',
    intro: 'Donated bins overflow when nobody knows they are full. WEBUILDPRO builds simple monitoring and segregation systems that connect the bin to the person who empties it.',
    crumb: 'CSR Waste Management', tags: ['Waste Management', 'Smart Dustbin', 'Swachh Bharat', 'Environment CSR'], img: I.boards,
    body: `
## Fix the route before the bin

Ask where the waste goes after collection. If wet and dry waste end up in the same truck, a clever segregation bin changes nothing. Map the full path first: who throws, who collects, who sorts and who buys.

## Technology that helps

| Stage | System | Result |
| --- | --- | --- |
| Disposal | Hands-free lid, clear sorting signs | Easier use |
| Storage | Fill-level alert | Fewer overflows |
| Collection | Route list and pickup record | Missed stops are visible |
| Sorting | Weighing station with a simple log | Data for each material |
| Composting | Temperature and moisture alerts | Better control of the pile |

## Where fill-level sensors make sense

They work well in places with uneven use, such as parks, stations, temples, hostels and event grounds. In a small office emptied every evening, a sensor adds cost and no value. We will tell you when a printed schedule is enough.

[[cta:csr-mid]]

## A school programme that lasts

Students can build their own smart bin in a workshop, then run a weekly waste audit. The bin becomes a science lesson, the audit becomes maths, and the habit goes home with them.

## Protect the workers

Include gloves, safe lifting height, smooth edges and lids that open wide. Talk to the collection staff before finalising the design. They know why the last bins were abandoned.

## Expect rough treatment

Outdoor bins face rain, heat, dust, theft and fire. We keep electronics in a sealed, removable unit, so a damaged bin does not mean a lost sensor.

## What to measure

- Overflow reports per week
- Kilograms of dry waste recovered
- Share of wet waste composted
- Pickups completed on time
- Income earned by the sorting group

Weight is better than the number of bins, because it shows what actually changed.`,
    faqs: [['Do smart dustbins really help?', 'They help where use is uneven and collection can respond to an alert. They do not fix a missing collection system.'], ['Can a smart bin run on solar power?', 'Often, yes. It depends on sunlight, sensor type and how frequently data is sent.'], ['Can schools join the project?', 'Yes. A student build and a weekly waste audit fit well together.']],
  }),
  page({
    slug: 'csr-project-proposal-format-for-ngos', title: 'CSR Funding for NGOs: Project Proposal Format with an Example', seo: 'CSR Funding for NGOs: Proposal Format & Example',
    desc: 'How NGOs can ask for CSR funding: a clear CSR project proposal format with a worked technology example, document checklist, budget heads, risks and the questions CSR teams ask.',
    intro: 'CSR teams read many proposals. Yours should tell them the problem, the people, the plan and the result within two pages. Use this format. If the project includes technology, WEBUILDPRO can prepare the technical section with you.',
    crumb: 'CSR Proposal Format', tags: ['CSR Proposal', 'NGO', 'Proposal Format', 'CSR-1'], img: I.bench,
    body: `
## How an NGO gets CSR funding

- **Check eligibility.** An independent trust, society or Section 8 company needs at least three years' track record in similar work, 12A and 80G registration and a CSR-1 number.
- **Match the company.** Read its CSR policy and past projects. Look first at companies with an office or plant near your community.
- **Send two pages.** Ask for a meeting, not for money.
- **Show a pilot.** A small, measured start is easier to approve than a large first grant.
- **Agree reporting early.** Know what data and bills the company will need before you sign.

We do not provide or arrange funding. We help you plan and build the technology part.

## The two-page format

| Section | What to write |
| --- | --- |
| Project title | What, for whom, where |
| Problem | One local fact with its source |
| Beneficiaries | Number, group and how they are selected |
| Solution | What will be done, in plain words |
| Schedule VII area | The item that fits, and why |
| Timeline | Monthly stages, starting with a pilot |
| Budget | Grouped by purpose |
| Results | Three measures, with a starting value |
| Upkeep | Who runs it after funding ends |
| About us | Similar work and registration details |

## Worked example (illustration only)

**Title:** Water tank monitoring for 10 village schools.

**Problem:** School tanks run dry without warning, and toilets close on those days. The NGO's own survey goes here.

**Solution:** Level sensors alert the caretaker by phone. Pumps can also be switched manually. Two people per cluster are trained in repair.

**Pilot:** Two schools for eight weeks, then eight more.

**Results:** Days without water, time taken to repair, caretakers able to fix common faults.

**Upkeep:** School committee and NGO technician, with a spares box.

Replace every detail with your own facts. A copied example is easy to spot.

[[cta:csr-mid]]

## Documents to keep ready

- Registration certificate and governing document
- PAN, and 12A and 80G registration
- CSR-1 registration number
- Audited accounts and annual reports for recent years
- List of board members or trustees
- Proof of similar projects

Each company has its own list, so ask for it first.

## Budget mistakes to avoid

- One large line called "equipment"
- No money for training, transport or repair
- No spare units
- GST forgotten
- A technology quote with no support period

## Questions a CSR manager will ask

- Why this location?
- Why your organisation?
- What happens in year two?
- What could go wrong?
- How will we know it worked?

Answer the fourth one honestly. A proposal with no risks looks like one nobody has thought through.

## What we add

For the technology part, we give you a system diagram, quantity list, installation plan, training plan, support terms and a formal quote. You own the proposal and the relationship with the funder.`,
    faqs: [['Is CSR-1 registration needed for an NGO?', 'An NGO that acts as a CSR implementing agency must register with the MCA through Form CSR-1 before it takes up CSR projects.'], ['How long should a CSR proposal be?', 'Two pages for the first approach is a good length. Keep the detailed plan and documents ready for the next step.'], ['Do you charge for the technical section?', 'Talk to us about the project first. We will tell you clearly what is included before any work starts.']],
  }),
  page({
    slug: 'csr-project-monitoring-and-impact-reporting', title: 'CSR Project Monitoring and Impact Reporting with IoT and Dashboards', seo: 'CSR Monitoring & Impact Reporting | IoT Dashboards',
    desc: 'Monitor CSR projects with sensors, mobile forms and dashboards. What to measure, when impact assessment is mandatory, and how to keep data honest and private.',
    intro: 'The photos look good, but is the project still working? WEBUILDPRO builds monitoring systems that answer that question with live data, for companies and NGOs running projects in several places.',
    crumb: 'CSR Monitoring', tags: ['CSR Monitoring', 'Impact Assessment', 'Dashboard', 'IoT'], img: I.boards,
    body: `
## Output, outcome and impact

| Level | Example for a school lab |
| --- | --- |
| Output | 30 kits delivered |
| Outcome | 240 students built a project this term |
| Impact | More students choose technical courses over several years |

Most reports stop at the first line. Sensors and simple forms make the second line possible. The third needs a proper study.

## What can be tracked automatically

- Working hours of a pump, light or machine
- Water level, temperature, air quality or energy
- Device online or offline
- Number of uses per day

People should record the rest: attendance, reasons for failure, repairs and user opinions.

## A dashboard people will open

We keep it to one screen: sites working, sites needing help, the trend for the main measure and overdue repairs. Each problem has an owner and a date. If a number does not lead to an action, we leave it out.

[[cta:csr-mid]]

## When is impact assessment mandatory?

Under the CSR rules, a company with an average CSR obligation of ₹10 crore or more over the three previous financial years must arrange impact assessment for projects of ₹1 crore or more that were completed at least a year earlier. It must be done by an **independent agency**.

That means we cannot build your project and also be its independent assessor. We can give the assessor clean data.

## Keep the data honest

- Record the starting value before the work begins
- Show gaps in the data and do not hide them
- Keep failed sites in the report
- Save the date, time and source of every reading

## Privacy

Do not put names, faces, health details or exact homes on an open dashboard. Get consent for photos, take extra care with children and limit who can download data.

## Adding monitoring to an existing project

You do not have to rebuild. We can often add a small sensor unit to pumps, solar systems, tanks or machines that are already installed. Start with the five sites that worry you the most.

Rules can change, so check the [MCA's CSR FAQs](${FAQ}) or ask your company secretary.`,
    faqs: [['Can WEBUILDPRO do our CSR impact assessment?', 'Not as an independent assessor for something we built. We can build the monitoring system and share the data with the agency you appoint.'], ['Can you monitor sites without internet?', 'Yes, options include mobile networks, long-range radio and devices that store data for later collection.'], ['Can NGO staff update data from a phone?', 'Yes. A simple mobile form can work along with the sensors.']],
  }),
];
