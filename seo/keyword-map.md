# webuildpro.in keyword map

Sources: Google Search Console (Aug–Oct 2026, 631 queries) + Google Ads Keyword Planner (India, Oct 2025–Sep 2026; 3 seed batches, ~19,000 ideas, ~1,100 with 100+ searches/mo).
Volumes are Keyword Planner ranges (account has no active spend, so no exact numbers).

Rule: **one owner page per cluster.** New content for a cluster goes on its owner page. Don't create a second page targeting the same cluster — that's what caused the cannibalisation fixed on 2026-10-26.

| Cluster (example queries) | Volume / mo | Owner page |
| --- | --- | --- |
| final year projects for cse / computer science / major project for cse final year | 1K–10K each | /blog/final-year-project-ideas-for-cse |
| final year projects for ece / ec final year project / ece major project | 1K–10K | /blog/final-year-project-ideas-for-ece |
| final year projects for eee / electrical engineering final year projects | 1K–10K | /blog/final-year-project-ideas-for-eee |
| mechanical engineering projects / mech project ideas / final year project mechanical | 1K–10K | /blog/final-year-project-ideas-for-mechanical |
| civil engg projects for final year / civil final year project | 100–1K | /blog/final-year-project-ideas-for-civil |
| aiml projects for final year / ai ml projects | 100–1K | /blog/final-year-project-ideas-for-aiml |
| mini project ideas for cse students / minor project ideas for cse / simple mini projects cse | 1K–10K | /blog/mini-project-ideas-cse-2026 |
| mini project ideas for ece students / ece mini projects | 100–1K | /blog/mini-project-ideas-ece-2026 |
| eee / mechanical / civil / aiml / ise / aero mini projects | 100–1K | /blog/mini-projects-for-{branch} |
| mini project ideas / mini projects / minor projects (generic) | 1K–10K | /mini-projects |
| project makers near me / engineering project makers near me | 1K–10K | Google Business Profile + /blog/final-year-engineering-project-makers-in-bangalore |
| project centre / project centre in bangalore / near me | 100–1K | /project-centre-bangalore |
| final year projects in bangalore | 10–100 | /final-year-projects-bangalore |
| ieee projects / ieee projects for cse/ece/eee | 1K–10K / 100–1K | /blog/ieee-projects-in-bangalore |
| iot projects / iot based projects / internet of things projects | 1K–10K | /blog/iot-projects-for-final-year (final year) · /blog/iot-based-mini-projects (mini) · /blog/iot-projects-in-bangalore-2026 (local) |
| embedded system projects for final year | 100–1K | /blog/embedded-systems-projects-for-final-year |
| arduino projects for engineering students / arduino mini project | 100–1K | /blog/arduino-projects-for-engineering-students |
| robotics projects / robotic arm project / line following robot | 1K–10K | /blog/robotics-projects-for-engineering-students |
| electronics projects / simple electronics projects / 555 projects | 1K–10K | /blog/electronics-projects-for-students |
| python mini projects / python projects for final year | 1K–10K / 100–1K | /blog/python-projects-for-final-year |
| machine learning / ai projects for final year / students | 1K–10K / 100–1K | /blog/machine-learning-projects-for-final-year |
| diploma final year project / diploma mechanical project | 1K–10K / 100–1K | /blog/diploma-final-year-projects |
| bca final year project / bca minor project | 100–1K | /blog/bca-final-year-projects |
| mca projects for final year / mca mini project | 100–1K | /blog/mca-final-year-projects |
| internship in bangalore / internship for engineering students | 1K–10K | /internship-bangalore |
| internship for ece students (+ in bangalore) | 1K–10K / 100–1K | /blog/internship-for-ece-students-bangalore |
| internship cse students / for cse students in bangalore | 1K–10K / 100–1K | /blog/internship-for-cse-students-bangalore |
| electrical engineering internships / internship for eee students | 1K–10K / 100–1K | /blog/internship-for-eee-students-bangalore |
| mechanical engineering internships / in bangalore | 1K–10K / 100–1K | /blog/internship-for-mechanical-engineering-students-bangalore |
| internship for aeronautical engineering students | 100–1K | /blog/internship-for-aeronautical-engineering-students-bangalore |
| embedded systems internship in bangalore | 100–1K | /blog/embedded-systems-internship-bangalore |
| final year project cost | 10–100 | /blog/final-year-project-cost-bangalore-2026 |

## Industrial / prototype track (no Keyword Planner data yet)
Higher-margin growth path. Existing owner pages: `/industrial` (prototype development, NDA, fixed quote), `/blog/drone-development-india-2026` (drone rules + costs), `/blog/startups-bangalore-hardware-prototype` (startup founders).
Next step: pull a Keyword Planner batch for "prototype development", "product development company bangalore", "drone manufacturer bangalore", "hardware startup prototype", "pcb design bangalore", "plc automation bangalore", then add rows here before writing new pages. Do not create a second page for any of these intents.

## Internal linking
The sitewide footer "Popular Guides" strip links every high-volume owner page above plus /faq and the two industrial posts, so none of them sits at 2 inbound links (blog index + sitemap) again. When a new owner page is added to this map, add it to `guideLinks` in `src/components/Footer.tsx` if its cluster is 1K+ monthly searches.

## Deliberately not targeted
- Generic big-tech intern searches (google/amazon/microsoft intern) — wrong intent.
- "arduino projects" (10K–100K) — hobbyist intent; covered indirectly by the engineering-students page.
- Civil construction / contractor terms — different business.
- Internship tracks WEBUILDPRO doesn't run (VLSI, data science, HR, MBA, etc.).
| matlab projects / matlab simulation projects / simulink projects (hub) | 1K–10K (est.) | /blog/matlab-projects-for-engineering-students · service: /matlab-projects-bangalore |
| matlab projects for eee / simulink power electronics projects | 100–1K (est.) | /blog/matlab-projects-for-eee |
| matlab projects for ece / communication / 5g matlab projects | 100–1K (est.) | /blog/matlab-projects-for-ece |
| image processing projects using matlab | 1K–10K (est.) | /blog/matlab-image-processing-projects |
| ev / electric vehicle matlab simulink projects | 100–1K (est.) | /blog/matlab-simulink-electric-vehicle-projects |
| renewable energy / solar mppt matlab projects | 100–1K (est.) | /blog/renewable-energy-matlab-simulink-projects |
| control system projects using matlab | 100–1K (est.) | /blog/control-system-projects-using-matlab |
| matlab projects for mtech / me | 100–1K (est.) | /blog/matlab-projects-for-mtech |
| matlab projects for mca / cse | 10–100 (est.) | /blog/matlab-projects-for-mca-cse |
| matlab mini projects | 100–1K (est.) | /blog/matlab-mini-projects |
| proteus / ltspice / multisim / ns3 simulation projects | 100–1K (est.) | /blog/electronics-circuit-simulation-projects |
| research paper writing services bangalore / ieee paper writing | 100–1K (est.) | /research-paper-writing-bangalore |
| how to write research paper / ieee paper format | 1K–10K (est.) | /blog/how-to-write-ieee-research-paper-for-final-year-project |

_Nov 2026 MATLAB/paper rows are estimates — verify in Keyword Planner and replace._
