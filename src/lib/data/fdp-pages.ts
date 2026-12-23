import type { IndustrialArticleData } from './industrial-pages';

/**
 * FDP cluster (added 2026-12-16). Owners that already exist and are NOT repeated here:
 * general FDP -> faculty-development-programme-fdp-iot-ai-robotics; agentic AI FDP -> faculty-development-programme-on-agentic-ai.
 * Rules: no prices; only real proof (CIT, Sept 2026, a student workshop); no accreditation or AICTE-approval claims.
 */
const D = '2026-12-16';
const IMG = (id: string) => `/images/industrial/${id}-800.webp`;
const I = {
  lab: { src: IMG('154b9d489-1788087013543'), alt: 'Engineering lab with automated rigs and a robotic arm', caption: 'Engineering lab with automated rigs and a robotic arm.' },
  boards: { src: IMG('1cf73093f-1784552159557'), alt: 'Electronics workbench with development boards and a schematic on screen', caption: 'Development boards and a schematic on an electronics workbench.' },
  arm: { src: IMG('1e68218a1-1788087015129'), alt: 'Robotic arm on a workbench in a workshop', caption: 'Robotic arm on a workbench.' },
  printer: { src: IMG('19ad06f89-1777065811253'), alt: 'FDM 3D printer printing a prototype part', caption: 'FDM 3D printer printing a prototype part.' },
};
const WHO = 'Principals, deans, HoDs, IQAC coordinators and FDP coordinators at engineering colleges, universities, polytechnics and management institutes who need an outside team to run a hands-on faculty development programme.';
const REL = [
  ['faculty-development-programme-fdp-iot-ai-robotics', 'Faculty Development Programme (overview)'],
  ['faculty-development-programme-on-agentic-ai', 'FDP on Agentic AI'],
  ['fdp-topics-for-engineering-faculty', 'FDP Topics for Engineering Faculty'],
  ['fdp-on-generative-ai', 'FDP on Generative AI'],
  ['fdp-on-robotics', 'FDP on Robotics'],
  ['fdp-on-internet-of-things', 'FDP on IoT'],
  ['fdp-on-drone-technology', 'FDP on Drone Technology'],
  ['fdp-on-ai-for-business-and-management', 'FDP on AI for Business'],
  ['fdp-on-machine-learning-with-python', 'FDP on Machine Learning'],
  ['fdp-on-3d-printing-and-product-design', 'FDP on 3D Printing'],
  ['fdp-on-embedded-systems-and-industry-4-0', 'FDP on Embedded Systems & Industry 4.0'],
  ['how-to-conduct-fdp-in-college', 'How to Conduct an FDP'],
  ['technical-seminars-for-engineering-students', 'Technical Seminars for Engineering Students'],
  ['iot-workshop-coorg-institute-of-technology', 'CIT IoT Workshop Case Study'],
];
const RUN = `
## How we run it on your campus

- We ask about your departments, lab and faculty level first, then send a day-wise plan and a fixed quote within 24 hours.
- Our engineers bring the kits. You provide a lab or hall, power points, a projector and Wi-Fi.
- Faculty work in small teams and build from the first day.
- Every participant keeps the code, the session material and lab experiments they can reuse with students.
- Participation certificates are included, and we can prepare a report with photos and attendance for your records.

We recently ran a 5-day hands-on IoT workshop for students at Coorg Institute of Technology. [See the photos and videos](/blog/iot-workshop-coorg-institute-of-technology).
`.trim();
type P = { slug: string; title: string; seo: string; desc: string; intro: string; crumb: string; tags: string[]; img: (typeof I)[keyof typeof I]; body: string; faqs: [string, string][] };
const page = (p: P): IndustrialArticleData => ({
  slug: p.slug, title: p.title, seoTitle: p.seo, description: p.desc, intro: p.intro, whoFor: WHO, breadcrumb: p.crumb,
  serviceName: p.crumb, formService: 'Faculty Development Programme', datePublished: D, dateModified: D, readTime: '5 min read',
  tags: ['FDP', 'Faculty Development Programme', ...p.tags], images: [p.img, I.lab],
  content: `[[cta:fdp]]\n\n${p.body.trim()}\n\n${RUN}`,
  faqs: p.faqs.map(([q, a]) => ({ q, a })),
  related: REL.filter(([s]) => s !== p.slug).map(([s, label]) => ({ href: `/blog/${s}`, label })),
});

export const fdpPages: IndustrialArticleData[] = [
  page({
    slug: 'fdp-topics-for-engineering-faculty', title: 'FDP Topics for Engineering Faculty: 40 Ideas by Department (2026–27)', seo: 'FDP Topics for Engineering Faculty 2026–27 | 40 Ideas',
    desc: '40 faculty development programme topics for CSE, ECE, EEE, mechanical, civil and management departments, with duration and what faculty can build in each.',
    intro: 'A good FDP topic does two things: faculty leave able to teach it, and the lab can use it next semester. WEBUILDPRO runs hands-on FDPs where faculty build working projects. Use this list to choose a topic, then message us for a day-wise plan.',
    crumb: 'FDP Topics', tags: ['FDP Topics', 'CSE', 'ECE', 'Mechanical'], img: I.boards,
    body: `
## How to choose an FDP topic

Ask three questions before you decide.

- **Will it change a lab or a course?** A topic that maps to a subject you already teach gets used. A trendy topic with no course behind it gets forgotten.
- **Can faculty build something in the time you have?** If not, narrow the topic. "IoT-based energy monitoring" works better than "IoT and its applications".
- **Does it suit a mixed group?** If several departments attend, pick a theme where each can bring its own problem.

## FDP topics for CSE, ISE and MCA

| Topic | Days | What faculty build |
| --- | --- | --- |
| Generative AI for teaching and research | 3–5 | A question-answering assistant over course notes |
| Agentic AI | 3–5 | An agent that uses tools to finish a task |
| Machine learning with Python | 5 | A trained and tested prediction model |
| Computer vision with OpenCV and YOLO | 3–5 | A live object detection demo |
| Deep learning for images | 5 | An image classifier |
| Full-stack web development | 5 | A deployed department app |
| Cloud basics and deployment | 3 | A live web service |
| Edge AI | 3–5 | A model running on a small board |

## FDP topics for ECE and EEE

| Topic | Days | What faculty build |
| --- | --- | --- |
| Internet of Things with ESP32 | 3–5 | A sensor node with a live dashboard |
| Embedded systems | 5 | A sensor-driven controller |
| Arduino for lab experiments | 2–3 | A set of ready lab experiments |
| PCB design | 3 | A finished board layout |
| Smart energy monitoring | 3 | A current and voltage monitor |
| MATLAB and simulation | 3–5 | A simulated control system |
| Wireless sensor networks | 3 | Multiple nodes reporting to one screen |
| Battery and EV basics | 3 | A battery monitoring set-up |

## FDP topics for mechanical, civil and aeronautical

| Topic | Days | What faculty build |
| --- | --- | --- |
| Robotics and automation | 5 | A mobile robot or a small arm |
| Drone technology | 3–5 | An assembled and configured drone |
| 3D printing and product design | 2–3 | A printed working part |
| CAD for prototyping | 3 | An assembly ready to print |
| Mechatronics | 5 | A motor, sensor and controller system |
| Industry 4.0 and machine monitoring | 3–5 | A vibration and temperature monitor |
| IoT for civil structures | 3 | A tilt and crack monitoring demo |
| Environmental monitoring | 3 | An air or water quality station |

## FDP topics for management and common programmes

| Topic | Days | What faculty build |
| --- | --- | --- |
| AI for business and management | 2–3 | A no-code workflow |
| Data analysis and dashboards | 3 | A live dashboard |
| Prompt writing for teachers | 1–2 | A lesson plan and question bank |
| Project-based learning | 2 | A project brief with a marking rubric |
| Design thinking with prototyping | 2–3 | A tested physical mock-up |
| Guiding final year projects | 2 | A review plan and checklist |
| Research writing and tools | 2–3 | A structured paper outline |
| Innovation and product development | 2–3 | A concept turned into a prototype plan |

## More cross-department ideas

- Robotics with AI for mixed CSE, ECE and mechanical groups
- Smart agriculture with sensors and automation
- Assistive devices for people with disabilities
- Smart campus: energy, water and waste monitoring
- Healthcare monitoring with wearable sensors
- Rescue and inspection robots
- Solar and renewable energy monitoring
- Setting up a project lab or makerspace

[[cta:fdp-mid]]

## Match the topic to the length

One or two days suits a single tool. Three days is enough for one working build. Five or six days lets faculty build, break, fix and present, which is where most of the confidence comes from.`,
    faqs: [['What is the best FDP topic for 2026–27?', 'For computing departments, generative AI and agentic AI are strong choices. For core branches, IoT, robotics and drones work well because faculty can reuse the builds in labs.'], ['How many days should an FDP be?', 'Three days is enough for one working build. Five or six days suits topics like robotics or machine learning.'], ['Can you customise an FDP topic for our department?', 'Yes. Tell us the department, subjects and lab equipment, and we will plan the sessions around them.']],
  }),
  page({
    slug: 'fdp-on-generative-ai', title: 'FDP on Generative AI: Hands-On Faculty Development Programme for Colleges', seo: 'FDP on Generative AI | Hands-On for College Faculty',
    desc: 'A 3 to 5-day hands-on FDP on generative AI for engineering, MCA and management faculty: prompting, document-based assistants, classroom use, assessment and responsible use.',
    intro: 'Your students already use generative AI. This FDP helps faculty get ahead of them. WEBUILDPRO runs it as a build programme: faculty create tools for their own subject and learn how to set assignments that still test understanding.',
    crumb: 'FDP on Generative AI', tags: ['Generative AI', 'LLM', 'RAG', 'Prompt Engineering'], img: I.boards,
    body: `
## What faculty will be able to do

- Explain in plain words how a large language model produces an answer, and why it can be confidently wrong
- Write prompts that give consistent results for lesson plans, question banks and feedback
- Build an assistant that answers only from their own course notes
- Redesign assignments so that copying an AI answer is not enough
- Set a clear AI-use policy for students

## Five-day plan

| Day | Sessions | Faculty build |
| --- | --- | --- |
| 1 | How language models work, tokens, limits, errors | A tested prompt set for one subject |
| 2 | Structured prompting, examples, checking output | A question bank with an answer key |
| 3 | Retrieval: connecting a model to your documents | A course-notes assistant |
| 4 | Simple apps, images, data and automation | A small web app or no-code tool |
| 5 | Assessment design, privacy, plagiarism, demos | A revised assignment and a final demo |

For a three-day version, we keep days 1, 3 and 5.

## Assessment after generative AI

This is the session faculty talk about most. Banning the tools rarely works, so we look at assignments that stay honest with them: short vivas on submitted work, asking students to find the mistakes in an AI answer, marking the process and not only the result, and tasks that use data collected in your own lab.

[[cta:fdp-mid]]

## Coding and no-code groups

Faculty from CSE and MCA usually want Python, APIs and vector search. Faculty from other departments want results without code. We can run both groups in parallel and bring them together for the demos.

## Generative AI or agentic AI?

Generative AI produces content: text, code, images. [Agentic AI](/blog/faculty-development-programme-on-agentic-ai) goes further and completes tasks by using tools. If your faculty are new to the subject, start with generative AI. If they already use it every day, choose the agentic AI programme.

## Responsible use

We cover what should never be pasted into a public tool, such as student records, unpublished research and exam papers. Faculty also practise checking facts and references, because models can invent both.`,
    faqs: [['Do faculty need coding experience for a generative AI FDP?', 'No. We run a no-code track for non-computing departments and a Python track for CSE and MCA faculty.'], ['Is this different from a student generative AI workshop?', 'Yes. It covers teaching, assessment design, research use and policy, which a student workshop does not.'], ['Do we need paid AI accounts?', 'We plan the sessions around free tools wherever possible and tell you in advance if anything else is needed.']],
  }),
  page({
    slug: 'fdp-on-robotics', title: 'FDP on Robotics: Hands-On Faculty Development Programme with Robot Builds', seo: 'FDP on Robotics | Hands-On Faculty Training',
    desc: 'Hands-on robotics FDP for ECE, EEE, mechanical and CSE faculty: motors, sensors, control, mobile robots, robotic arms and robot vision, with lab experiments to reuse.',
    intro: 'Robotics is hard to teach from slides. In a WEBUILDPRO robotics FDP, faculty wire, program and debug their own robot, then leave with experiments they can run in the next semester.',
    crumb: 'FDP on Robotics', tags: ['Robotics', 'Robotic Arm', 'Arduino', 'Automation'], img: I.arm,
    body: `
## Who it suits

Mechanical faculty usually know mechanisms but not code. CSE faculty are the other way round. Mixed teams are the best way to run this FDP, because each robot needs both.

## Five-day plan

| Day | Sessions | Faculty build |
| --- | --- | --- |
| 1 | Robot anatomy, motors, drivers, power | A driving robot base |
| 2 | Sensors and feedback | Line following and obstacle avoidance |
| 3 | Wireless and phone control | A Bluetooth or Wi-Fi controlled robot |
| 4 | Servo joints and robotic arms | A small pick-and-place arm |
| 5 | Adding vision or voice, fault-finding, demos | A team robot challenge |

## Faults we teach on purpose

Most robotics labs fail for simple reasons, so we make faculty meet them during the FDP:

- The controller resets when the motors start, because both share a weak supply
- The robot pulls to one side, because two motors are never identical
- Sensor readings jump around, because of loose grounds or sunlight
- Servos shake, because they need more current than the board can give

A teacher who has fixed these once can keep a student lab running.

[[cta:fdp-mid]]

## Lab experiments you can reuse

- Speed control of a DC motor
- Distance measurement and obstacle avoidance
- Line following with tuning
- Servo positioning and joint angles
- Pick-and-place sequence
- Remote control over Bluetooth

## From FDP to a robotics lab

If you are planning a permanent set-up, the FDP is a good first step. Faculty find out which builds suit your syllabus before the college commits to equipment. We can then help with a [robotics lab for your college](/blog/robotics-lab-setup-for-engineering-colleges).`,
    faqs: [['Which departments can attend a robotics FDP?', 'ECE, EEE, mechanical, mechatronics and CSE. Mixed teams work best.'], ['Do faculty need programming knowledge?', 'Basic knowledge helps but is not required. We start from simple programs and provide working code to modify.'], ['Will you bring the robot kits?', 'Yes. Our team brings the kits and tools for the sessions.']],
  }),
  page({
    slug: 'fdp-on-internet-of-things', title: 'FDP on IoT: Hands-On Internet of Things Programme for Faculty', seo: 'FDP on IoT (Internet of Things) | Hands-On Training',
    desc: 'Hands-on IoT FDP for ECE, EEE, CSE and instrumentation faculty: ESP32, sensors, Wi-Fi, MQTT, cloud dashboards, alerts and IoT security, with reusable lab experiments.',
    intro: 'An IoT lab needs faculty who can handle the whole chain: sensor, board, network, cloud and phone. WEBUILDPRO’s IoT FDP takes faculty through every link with real hardware, and includes ready lab experiments.',
    crumb: 'FDP on IoT', tags: ['IoT', 'ESP32', 'MQTT', 'Cloud Dashboard'], img: I.boards,
    body: `
## The chain faculty learn to build

| Layer | What we use | What usually goes wrong |
| --- | --- | --- |
| Sensor | Temperature, gas, soil, current, motion | Wrong voltage, no calibration |
| Controller | ESP32 or NodeMCU | Pins that clash at start-up |
| Network | Wi-Fi, HTTP, MQTT | Campus Wi-Fi that blocks devices |
| Cloud | A dashboard with history | Sending data too fast |
| User | Phone alerts and remote control | Alerts repeated every second |

## Five-day plan

- **Day 1:** Boards, digital and analogue signals, first sensor readings
- **Day 2:** Reading several sensors, calibration, local display
- **Day 3:** Wi-Fi, sending data to the cloud, live dashboard
- **Day 4:** Alerts, remote control, MQTT, basic security
- **Day 5:** Team mini project, testing and demos

## Plan for campus Wi-Fi

Many college networks use a login page that small boards cannot open. We check this before the FDP and bring a fallback, so the cloud sessions do not stop halfway. We also show faculty how to design experiments that still work when the internet does not.

[[cta:fdp-mid]]

## Project themes by department

- **ECE:** multi-node sensor networks
- **EEE:** energy and load monitoring
- **Mechanical:** machine temperature and vibration monitoring
- **Civil:** water level and environmental monitoring
- **CSE:** dashboards, data storage and prediction

## Security basics every IoT course should include

Default passwords, keys left inside code and open dashboards are common in student projects. Faculty practise fixing each one, so good habits reach the students too.

Planning a permanent facility? See our guide to an [IoT lab or centre of excellence](/blog/iot-lab-setup-centre-of-excellence).`,
    faqs: [['Which board do you use in the IoT FDP?', 'Mostly ESP32 and NodeMCU, because they have built-in Wi-Fi and suit student labs. We can also plan sessions around boards your lab already owns.'], ['Can the IoT FDP run in three days?', 'Yes. The three-day version covers sensors, the cloud dashboard and one team project.'], ['Do faculty get lab manuals?', 'Faculty receive the code, connection details and experiment plans used in the sessions.']],
  }),
  page({
    slug: 'fdp-on-drone-technology', title: 'FDP on Drone Technology: Hands-On UAV Programme for Engineering Faculty', seo: 'FDP on Drone Technology | Hands-On UAV Training',
    desc: 'Hands-on drone technology FDP for aeronautical, mechanical, ECE and civil faculty: drone assembly, flight controllers, tuning, payloads, applications and safe flying rules.',
    intro: 'Drones bring mechanics, electronics, control and software into one machine, which makes them excellent for teaching. WEBUILDPRO has built drone systems for student and industry projects, and this FDP passes that bench experience to your faculty.',
    crumb: 'FDP on Drone Technology', tags: ['Drone', 'UAV', 'Flight Controller', 'Aeronautical'], img: I.lab,
    body: `
## What faculty learn

- How thrust, weight, battery and flight time affect each other
- How to choose a frame, motors, speed controllers, propellers and battery that suit each other
- Assembly, wiring and soldering checks
- Flight controller set-up, calibration and failsafe settings
- Basic tuning and reading what the drone is telling you
- Payloads such as cameras, sprayers and arms

## Five-day plan

| Day | Focus |
| --- | --- |
| 1 | Drone types, forces, component selection exercise |
| 2 | Frame assembly, motors, power wiring |
| 3 | Flight controller, radio, calibration, failsafe |
| 4 | Bench tests, simulator practice, supervised demo where permitted |
| 5 | Payloads, applications, lab planning and demos |

## Safety and rules come first

Propellers come off for every bench test. Lithium batteries are charged, stored and checked under supervision. Outdoor flying in India is governed by the Drone Rules, so any flight depends on your location, the airspace and the permissions in place. If your campus is in a restricted area, we use a simulator and tethered or bench tests instead.

[[cta:fdp-mid]]

## A real payload example

We built a [drone arm for coconut cutting](/blog/prototype-case-studies-bangalore) for CADOpt Technologies. It is a useful classroom problem: what happens to balance, battery life and control when an arm moves under a flying machine?

## Where drones fit in your syllabus

- **Aeronautical:** performance and stability
- **Mechanical:** frame design, vibration, materials
- **ECE and EEE:** power electronics, sensors, radio links
- **Civil:** mapping and inspection
- **CSE:** image processing and path planning

For a permanent facility, see [drone lab setup for engineering colleges](/blog/drone-lab-setup-for-engineering-colleges).`,
    faqs: [['Will faculty fly a drone during the FDP?', 'Only where the location, airspace and permissions allow it. Otherwise we use a simulator and bench tests.'], ['Is this a drone pilot licence course?', 'No. It is a technical programme on building, configuring and teaching drones. Pilot certification is done only through authorised training organisations.'], ['Which departments benefit most?', 'Aeronautical, mechanical, ECE, EEE and civil, and CSE for vision and path planning.']],
  }),
  page({
    slug: 'fdp-on-ai-for-business-and-management', title: 'FDP on AI for Business and Management: For MBA and Commerce Faculty', seo: 'FDP on AI for Business | MBA & Commerce Faculty',
    desc: 'A no-code FDP on AI in business for MBA, BBA and commerce faculty: AI for marketing, finance, HR and operations, dashboards, workflow automation and case-based teaching.',
    intro: 'Management faculty do not need to become programmers. They need to judge where AI helps a business, where it fails, and how to teach that. WEBUILDPRO runs this FDP with no code and real business tasks.',
    crumb: 'FDP on AI for Business', tags: ['AI for Business', 'MBA', 'Automation', 'Management'], img: I.boards,
    body: `
## AI by business function

| Function | Task faculty try | Question to discuss in class |
| --- | --- | --- |
| Marketing | Draft and compare campaign versions | Who checks the claims? |
| Finance | Summarise a report and question the numbers | What if the summary is wrong? |
| HR | Write a job description and screen sample profiles | Where can bias enter? |
| Operations | Sort complaints and spot patterns | What should a person still decide? |
| Sales | Plan follow-ups from enquiry data | What does the customer see? |
| Strategy | Compare options with clear criteria | Is the reasoning sound? |

## Three-day plan

- **Day 1:** What AI can and cannot do, prompting for business tasks, checking output
- **Day 2:** Spreadsheets and dashboards, no-code workflow automation
- **Day 3:** Simple AI agents, cost and risk, case design, faculty presentations

## Build a case from your own city

Imported case studies often feel distant to students. On day three, each faculty team picks a local business, such as a clinic, a distributor or a restaurant. They map one process, choose a step worth automating and work out the risk. That becomes a case they can teach next term.

[[cta:fdp-mid]]

## Teaching students to question AI

Good managers will not be the ones who accept every answer. Faculty practise three checks with students: where did this figure come from, what is missing, and who is responsible if it is wrong?

## Keeping business data safe

We cover confidential data, customer information and the difference between public and company tools. Students entering internships need this as much as they need prompts.

Looking for a student programme? See the [AI workshop for MBA students](/blog/ai-workshop-for-mba-students).`,
    faqs: [['Do management faculty need technical knowledge?', 'No. Every exercise uses no-code tools and familiar business tasks.'], ['Can commerce and economics faculty join?', 'Yes. The examples can be adapted for commerce, economics and entrepreneurship.'], ['How long is the programme?', 'Two to three days is typical. A one-day introduction is also possible.']],
  }),
  page({
    slug: 'fdp-on-machine-learning-with-python', title: 'FDP on Machine Learning with Python: Practical Programme for Faculty', seo: 'FDP on Machine Learning with Python | Hands-On',
    desc: 'A 5-day hands-on machine learning FDP for engineering faculty: Python, data cleaning, regression, classification, evaluation, image basics and common mistakes in student projects.',
    intro: 'Many student ML projects show a high accuracy that means nothing. This FDP helps faculty teach machine learning properly and spot those problems at review. WEBUILDPRO’s developers build AI and ML projects, and they bring that practical view to the sessions.',
    crumb: 'FDP on Machine Learning', tags: ['Machine Learning', 'Python', 'Data Science', 'AI'], img: I.boards,
    body: `
## Five-day plan

| Day | Sessions | Faculty build |
| --- | --- | --- |
| 1 | Python refresher, tables, charts | A cleaned data set |
| 2 | Regression, training and test data | A prediction model |
| 3 | Classification, decision trees, choosing a measure | A classifier with a proper report |
| 4 | Images and neural network basics | An image classifier |
| 5 | Sensor data, simple deployment, project reviews | A model with a small interface |

## Mistakes faculty learn to catch

- **Testing on training data.** The model has already seen the answers.
- **Leakage.** A column gives away the result, so the score looks perfect.
- **Unbalanced data.** If 95 of 100 samples are normal, a model that always says "normal" scores 95% and detects nothing.
- **No baseline.** Without a simple comparison, nobody knows if the model helps.
- **Copied notebooks.** The student cannot explain one line of it.

[[cta:fdp-mid]]

## Use data from your own labs

Public data sets are fine for practice, but local data makes better teaching. Mechanical faculty can use vibration readings, EEE faculty can use load data and civil faculty can use material test results. Bring a sample file if you have one and we will use it.

## A quick viva checklist

Ask every ML project team these five questions:

- Where did the data come from?
- How did you split it?
- What does one row mean?
- Which cases does the model get wrong?
- What happens if you remove this feature?

Faculty who want language models can follow this with the [generative AI FDP](/blog/fdp-on-generative-ai).`,
    faqs: [['Do faculty need to know Python already?', 'Basic programming helps. The first day is a refresher, and we share notebooks in advance.'], ['What computers are needed?', 'Normal laptops or lab computers with a browser are enough for most sessions.'], ['Is deep learning included?', 'Yes, at an introductory level with an image classification exercise.']],
  }),
  page({
    slug: 'fdp-on-3d-printing-and-product-design', title: 'FDP on 3D Printing and Product Design: From CAD to a Working Part', seo: 'FDP on 3D Printing & Product Design | Hands-On',
    desc: 'Hands-on 3D printing FDP for mechanical, design, ECE and civil faculty: CAD for printing, slicing, materials, print failures, tolerances and product enclosures.',
    intro: 'Many colleges own a 3D printer that only one person can operate. This FDP fixes that. WEBUILDPRO uses 3D printing in client prototypes, and we teach faculty to design, print, measure and correct real parts.',
    crumb: 'FDP on 3D Printing', tags: ['3D Printing', 'Additive Manufacturing', 'CAD', 'Product Design'], img: I.printer,
    body: `
## Three-day plan

| Day | Sessions | Faculty make |
| --- | --- | --- |
| 1 | Printing processes, CAD rules for printing, slicing | A simple bracket |
| 2 | Tolerances, fits, snap joints, materials | A box with a lid that actually closes |
| 3 | Printer maintenance, failures, electronics enclosures | An enclosure for a real circuit board |

## The skill most courses skip: tolerance

A 10 mm peg will not fit a printed 10 mm hole. Faculty print a small test piece, measure it and work out the gap their own printer needs. That one exercise explains more about manufacturing variation than an hour of theory.

## Reading a failed print

| What you see | Likely cause |
| --- | --- |
| Corners lift from the bed | Poor adhesion or cooling too fast |
| Thin strings between parts | Temperature or retraction settings |
| Layers shift sideways | Loose belt or the nozzle hit the part |
| Part snaps along a line | Printed in the wrong direction for the load |

[[cta:fdp-mid]]

## From part to product

We built [app-controlled hotel locks](/blog/prototype-case-studies-bangalore) in 3D-printed enclosures for a company in Dubai. An enclosure like that has to hold the electronics, leave room for wires, take screws and mount to a surface. Faculty work through the same decisions on day three.

## Keeping the printer running after the FDP

We leave the lab with a simple routine: daily checks, how to store material, when to replace a nozzle and a booking sheet for students. It helps stop the printer becoming a display piece.`,
    faqs: [['Do we need our own 3D printer?', 'It helps, because faculty then learn on the machine they will use. If you do not have one, tell us and we will plan for it.'], ['Which CAD software do you use?', 'We can work with the CAD software your college already teaches.'], ['Is this only for mechanical faculty?', 'No. ECE, design, civil and architecture faculty use printed parts and models too.']],
  }),
  page({
    slug: 'fdp-on-embedded-systems-and-industry-4-0', title: 'FDP on Embedded Systems and Industry 4.0: Machine Monitoring, Hands-On', seo: 'FDP on Embedded Systems & Industry 4.0',
    desc: 'Hands-on FDP on embedded systems and Industry 4.0 for ECE, EEE, mechanical and instrumentation faculty: controllers, sensors, machine monitoring, dashboards and maintenance data.',
    intro: 'Industry 4.0 becomes clear when faculty connect one machine and watch its data change. In this FDP, WEBUILDPRO helps faculty build a small machine monitoring system from sensor to dashboard.',
    crumb: 'FDP on Embedded Systems', tags: ['Embedded Systems', 'Industry 4.0', 'IIoT', 'Automation'], img: I.lab,
    body: `
## One build, five days

Faculty work on a single system all week, so each topic has a purpose.

| Day | Topic | System after the session |
| --- | --- | --- |
| 1 | Controllers, inputs, outputs, interrupts | Reads a switch and drives an output |
| 2 | Temperature, vibration and current sensing | Reads the condition of a motor |
| 3 | Displays, alarms, safe shutdown logic | Warns the operator locally |
| 4 | Networking and dashboards | Sends live data to a screen |
| 5 | Trends, simple fault detection, demos | Shows when the machine behaves differently |

## Embedded, IoT and Industry 4.0: the difference

- **Embedded system:** a controller doing one job inside a product
- **IoT:** embedded devices that share data over a network
- **Industry 4.0:** using that data to run a factory better

Students mix these up constantly. Building all three in order makes the difference obvious.

[[cta:fdp-mid]]

## What a lab model cannot show

We are direct about this with faculty. A learning board on a bench is not factory equipment. Real plants use industrial controllers, isolation, protective enclosures and strict safety procedures. The FDP explains these gaps so that students do not walk into industry with the wrong idea.

## Student projects that can follow

- Motor health monitor with temperature and vibration
- Power use tracker for a lab machine
- Tank level control with overflow protection
- Production counter with a shift report
- Smoke and gas alarm with remote alerts

If you want kits for regular lab hours, we also build [custom embedded systems trainer kits](/blog/embedded-systems-trainer-kit-custom).`,
    faqs: [['Does this FDP include PLC programming?', 'The main build uses microcontrollers. If you need PLC sessions, tell us which PLC your lab has and we will confirm what we can cover.'], ['Is it suitable for mechanical faculty?', 'Yes. Machine condition monitoring is a good entry point for mechanical faculty.'], ['Can we use our own lab machines?', 'Often, yes, with non-contact or low-voltage sensing and your lab in-charge present.']],
  }),
  page({
    slug: 'how-to-conduct-fdp-in-college', title: 'ATAL FDP Guide: How Colleges Apply, Plan and Conduct an FDP', seo: 'ATAL FDP Guide: Apply, Plan & Conduct an FDP',
    desc: 'A guide to AICTE ATAL FDPs and college FDPs for coordinators: who can apply, FDP proposal format, sample schedule, records to keep and the final report.',
    intro: 'You have been made the FDP coordinator and the date is close. This guide explains AICTE ATAL FDP sponsorship and gives you the proposal format, a schedule and the records to keep. If you need a team to deliver the technical sessions, WEBUILDPRO can run them on your campus.',
    crumb: 'How to Conduct an FDP', tags: ['FDP Proposal', 'ATAL FDP', 'FDP Schedule', 'IQAC'], img: I.lab,
    body: `
## Start 6 to 8 weeks before

| When | What to finish |
| --- | --- |
| Week 1 | Topic, dates, target group, approval in principle |
| Week 2 | Proposal, budget heads, resource persons |
| Weeks 3–4 | Brochure, registration form, invitations |
| Week 5 | Lab check, kits, Wi-Fi, software |
| Week 6 | Confirm participants, print schedule |
| After the FDP | Feedback, certificates, report within a week |

## FDP proposal format

- **Title:** specific, with the skill in it
- **Need:** which course, lab or gap this addresses
- **Objectives:** three or four, each one measurable
- **Participants:** departments, number, required background
- **Day-wise schedule:** with the build for each day
- **Resource persons:** name, role and relevant work
- **Budget heads:** honorarium, travel, kits, food, printing
- **Outcomes:** what will change in teaching, and by when

The last point is the one most proposals leave weak. "Two new experiments added to the IoT lab by next semester" is far stronger than "faculty will gain knowledge".

## AICTE ATAL sponsorship

AICTE supports FDPs through its Training and Learning (ATAL) Academy. For 2026–27 it [announced 500 offline programmes](https://www.newkerala.com/news/a/aicte-launches-500-offline-atal-faculty-development-programs-138.htm), with applications closing on 13 April 2026. Only AICTE-approved institutions can apply. Dates and rules change each year, so check the [AICTE ATAL page](https://aicte-india.org/atal/) before you plan around it.

WEBUILDPRO is not AICTE. The college applies for the sponsorship, and we can support the technical sessions.

[[cta:fdp-mid]]

## A daily schedule that works

| Time | Session |
| --- | --- |
| 9:30–11:00 | Concept with a live demo |
| 11:15–1:00 | Guided build |
| 2:00–3:30 | Team build |
| 3:45–4:30 | Fault-finding and questions |
| 4:30–5:00 | Recap and how to teach this topic |

Keep the afternoon practical. Attention drops fastest in lectures after lunch.

## Records to keep

Keep the approval letter, brochure, participant list, daily attendance, photos with dates, session material, feedback summary, certificates issued and final report. Your IQAC team will tell you the exact format they need.

## Check the result a month later

Feedback on the last day mostly measures mood. Send three questions after a month: what have you used, what stopped you, and what help do you need? It also gives you the topic for the next FDP. Need ideas now? See [40 FDP topics by department](/blog/fdp-topics-for-engineering-faculty).`,
    faqs: [['Who can apply for an AICTE ATAL FDP?', 'AICTE-approved institutions. Check the AICTE ATAL page for the current year’s dates and conditions.'], ['Can an outside company conduct an FDP?', 'Colleges regularly invite industry resource persons. The college stays the organiser, and follows its own approval process and any sponsor conditions.'], ['How early should we plan an FDP?', 'Six to eight weeks is comfortable. If your date is closer, message us with the topic and we will tell you honestly what is possible.']],
  }),
];
