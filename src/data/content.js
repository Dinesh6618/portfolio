import {
  Ambulance,
  Baby,
  BarChart3,
  Binary,
  BookOpen,
  Brain,
  CalendarCheck,
  Cloud,
  Coffee,
  Code2,
  Database,
  FileCode2,
  Fingerprint,
  GitBranch,
  Globe,
  HeartPulse,
  Layers,
  Palette,
  ScanEye,
  ScanSearch,
  Terminal,
  Webhook,
  Wrench,
  Zap,
  Braces,
  Cpu,
  Globe2,
  Workflow,
} from 'lucide-react'
import { GithubIcon } from '../components/Icons.jsx'
import { aifbPhotos, ghostEvidence } from './research.js'

// ---------------------------------------------------------------------------
// All portfolio copy lives here, so the components stay presentational.
// ---------------------------------------------------------------------------

export const summary =
  'Artificial Intelligence and Data Science student with experience in developing AI/DS, data-driven, web, and software-based projects. Passionate about problem-solving, hackathons, and building practical technology solutions. Experienced in Python, machine learning, data analysis, databases, APIs, cloud platforms, and modern development tools.'

export const focusAreas = [
  { icon: Brain, title: 'AI / DS', text: 'Data science, machine learning and AI-powered data analysis.' },
  { icon: BarChart3, title: 'Data-driven apps', text: 'Applications that turn data into useful decisions.' },
  { icon: Globe2, title: 'Web & software', text: 'Full-stack products with APIs, databases and cloud services.' },
  { icon: Workflow, title: 'Hackathons', text: 'Building practical solutions to real-world problems.' },
]

// Photos shown in the About section (files in /public/about/). Alt text describes what is in the picture.
export const aboutPhotos = [
  {
    src: '/achievements/healthathon-cheque.webp',
    alt: 'Four members of Team DADA holding a ₹1,00,000 Special Recognition cheque at the Health-a-thon 2026 entrance',
    width: 1400,
    height: 1050,
    position: '46% 50%',
    caption: 'Health-a-thon 2026',
    title: 'MaternaSync',
    description: 'Built MaternaSync with Team DADA for the Maternal and Child Health track of Health-a-thon 2026, by Koita Foundation and the Koita Centre for Digital Health, IIT Bombay. Selected among the Top 30 finalist teams from 4,500+ registrations and 467 ideas, and won the ‘Rising Healthcare Innovators’ award, a ₹1,00,000 Special Recognition prize.',
  },
  {
    src: '/about/workshop-talk.webp',
    alt: 'Speaking into a microphone in front of a classroom of students working on laptops',
    width: 900,
    height: 1200,
    position: '50% 72%',
    caption: 'Speaking to students',
    title: 'CLICK',
    description: 'Developed CLICK, a C-learning platform by Team DADA, deployed across all 7 first-year AI & DS sections at Rajalakshmi Engineering College. Features include microlearning, chapter tests, coding practice, and progress tracking, with support for PWA, Windows, Android, and a VS Code extension. Built using Supabase PostgreSQL and Cloudflare Workers with zero department budget.',
  },
  {
    src: '/about/hands-on-session.webp',
    alt: 'A group of students gathered around laptops and electronics at a hands-on session',
    width: 717,
    height: 403,
    position: '50% 50%',
    caption: 'Hands-on session',
    title: 'SEVPS',
    description: 'Developed SEVPS (Smart Emergency Vehicle Priority System), an AI-powered platform designed to reduce ambulance delays through intelligent routing, traffic-signal priority, congestion prediction, and hospital readiness tracking. Implemented role-based dashboards, real-time WebSocket updates, push notifications, and GIS-based routing using PostGIS. Shortlisted through multiple evaluation rounds at CIH’26, a 24-hour national hackathon among 800+ participating teams.',
  },
  {
    src: '/about/gramsentinel-hackathon.png',
    alt: 'Dinesh working on a laptop at the VMEDITHON V3.0 hackathon',
    width: 421,
    height: 692,
    position: '50% 50%',
    caption: 'VMEDITHON V3.0 finalist',
    title: 'GramSentinel',
    description: 'Developed GramSentinel, an AI-powered, multi-agent rural healthcare early-warning system combining community signals and individual health insights to identify potential health risks. Integrated human-in-the-loop review, evidence-based risk assessment, scenario replay, and What-If simulation for informed decision-making. Proudly emerged as a finalist at VMEDITHON V3.0, a 24-hour hackathon.',
  },
]

export const education = [
  {
    school: 'Rajalakshmi Engineering College, Chennai',
    program: 'B.Tech. Computer Science Engineering',
    period: '2024 – 2028',
    tag: 'Pursuing',
  },
  {
    school: 'Elite School, Chennai',
    program: 'Higher Secondary Education',
    period: '2024',
    tag: 'Completed',
  },
]

export const skillGroups = [
  {
    id: 'programming',
    title: 'Programming',
    icon: Code2,
    skills: [
      { name: 'Python', icon: Terminal },
      { name: 'Java', icon: Coffee },
      { name: 'C', icon: Binary },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    icon: Globe,
    skills: [
      { name: 'HTML', icon: FileCode2 },
      { name: 'CSS', icon: Palette },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: Database,
    skills: [
      { name: 'MySQL', icon: Database },
      { name: 'MongoDB', icon: Layers },
      { name: 'Supabase', icon: Zap },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / DS',
    icon: Brain,
    skills: [
      { name: 'Machine Learning', icon: Brain },
      { name: 'Data Analysis', icon: BarChart3 },
      { name: 'Computer Vision', icon: ScanEye },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: Wrench,
    skills: [
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: GithubIcon },
      { name: 'VS Code', icon: Braces },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud / Backend',
    icon: Cloud,
    skills: [
      { name: 'Supabase', icon: Zap },
      { name: 'Cloudflare Workers', icon: Cloud },
      { name: 'REST APIs', icon: Webhook },
    ],
  },
]

export const projectFilters = ['All', 'AI / DS', 'Full-Stack', 'Real-time', 'Web']

// Screenshots live in /public/projects/. A missing file just shows a labelled placeholder.
// Set `links.repo` / `links.live` to a real URL to enable those buttons.
const shot = (file, caption) => ({ src: `/projects/${file}`, caption })

export const projects = [
  {
    id: 'maternasync',
    name: 'MaternaSync',
    tagline: 'AI-Powered Maternal Healthcare Coordination Platform',
    icon: Baby,
    accent: '#f5d97a',
    categories: ['Full-Stack', 'AI / DS'],
    tech: ['React', 'TypeScript', 'FastAPI', 'SQLite', 'LangGraph', 'Whisper', 'PyMuPDF'],
    description:
      'Developed a multi-role maternal healthcare platform connecting patients, caregivers and doctors through health check-ins, care coordination, clinical reference management and AI-assisted workflows. Implemented rule-based check-in validation, searchable medical references with PDF page-level retrieval, and speech-to-text support to improve healthcare information accessibility and continuity of care. Won the ‘Rising Healthcare Innovators’ award at Health-a-thon 2026.',
    // no bullet list: the description already covers the features, and a longer page makes the whole book taller
    features: [],
    links: { repo: '', live: '' },
    // these are event photos rather than screenshots of the app
    shotNoun: 'photo',
    screenshots: [
      { src: '/achievements/healthathon-cheque.webp', caption: 'Team DADA with the ₹1,00,000 Special Recognition cheque at the Grand Finale' },
      { src: '/achievements/healthathon-college-team.webp', caption: 'Back at college with the prize cheque' },
      { src: '/achievements/healthathon-college-office.webp', caption: 'Team DADA with the cheque in a college office' },
    ],
  },
  {
    id: 'ghost-evidence',
    name: 'Ghost Evidence',
    tagline: 'Explainable AI Framework for Digital Forensic Event Reconstruction',
    icon: Fingerprint,
    accent: '#f5d97a',
    categories: ['Full-Stack', 'AI / DS'],
    tech: ghostEvidence.tech,
    description: ghostEvidence.description,
    features: [],
    links: { repo: '', live: '' },
    shotNoun: 'photo',
    screenshots: aifbPhotos,
  },
  {
    id: 'click',
    name: 'CLICK',
    tagline: 'Programming Using C Learning Platform',
    icon: BookOpen,
    accent: '#f2cf5b',
    categories: ['Full-Stack', 'Web'],
    tech: ['JavaScript', 'Supabase', 'Cloudflare Workers', 'VS Code Extension API'],
    description:
      'Built a C-learning platform for college students with microlearning, tests, and progress tracking. Shipped as a PWA, Windows executable, Android APK, and TypeScript VS Code extension for in-editor practice, backed by Supabase PostgreSQL and session authentication on Cloudflare Workers.',
    features: [
      'Interactive C programming learning.',
      'Tests and student progress tracking.',
      'Progressive Web App.',
      'Windows and Android support.',
      'VS Code extension integration.',
      'Supabase-backed storage and authentication.',
    ],
    links: { repo: '', live: '' },
    screenshots: [
      shot('click-home.webp', 'Home: welcome hero and the learning path'),
      shot('click-lesson.webp', 'Microlearning lesson: the three parts of a for loop'),
      shot('click-fill-code.webp', 'Chapter test: fill in the missing parts of a C program'),
      shot('click-test-complete.webp', 'Chapter test complete with XP awarded'),
      shot('click-practice.webp', 'Practice problem with sample input/output, opened in VS Code'),
    ],
  },
  {
    id: 'sevps',
    name: 'SEVPS',
    tagline: 'Smart Emergency Vehicle Priority System',
    icon: Ambulance,
    accent: '#d4af37',
    categories: ['Full-Stack', 'Real-time', 'AI / DS'],
    tech: ['Django', 'DRF', 'Django Channels', 'PostgreSQL/PostGIS', 'React', 'Docker'],
    description:
      'Developed a real-time emergency vehicle platform providing ambulance traffic-signal priority, fastest routing over PostGIS spatial data, and live hospital readiness tracking. Included admin, driver, paramedic, and hospital dashboards with WebSocket updates, push notifications, and explainable ML estimators.',
    features: [
      'Real-time ambulance tracking.',
      'Emergency route optimization.',
      'Traffic signal priority.',
      'Hospital readiness monitoring.',
      'Live dashboard updates.',
      'Explainable ML estimators.',
    ],
    links: { repo: '', live: '' },
    screenshots: [
      shot('sevps-operations-map.webp', 'Operations map: live ambulances, signals and traffic flow'),
      shot('sevps-analytics.webp', 'Admin analytics: response-time and demand charts'),
      shot('sevps-hospital.webp', 'Hospital dashboard: readiness, resources and inbound ambulance alerts'),
      shot('sevps-paramedic.webp', 'Paramedic app: recommended hospital selection'),
      shot('sevps-driver.webp', 'Driver app: navigation with green-corridor signals ahead'),
    ],
  },
  {
    id: 'gramsentinel',
    name: 'GramSentinel',
    tagline: 'Multi-Agent Rural Health Warning System',
    icon: HeartPulse,
    accent: '#e8c14f',
    categories: ['Full-Stack', 'Real-time', 'AI / DS'],
    tech: ['React', 'TypeScript', 'Django REST', 'PostgreSQL', 'Django Channels', 'WebSockets'],
    description:
      'Developed a multi-agent rural healthcare platform connecting ASHA/health-worker observations with community-level early-warning intelligence. Combined individual RuralCare decision support, multi-source signal correlation, deterministic safety verification, real-time dashboards, and human-led investigation.',
    features: [
      'Rural healthcare monitoring.',
      'Early-warning intelligence.',
      'Multi-source signal correlation.',
      'Real-time dashboards.',
      'Human-led investigation workflow.',
    ],
    links: { repo: '', live: '' },
    screenshots: [
      shot('gramsentinel-worker-portal.webp', 'RuralCare worker portal: assessments, triage and community symptom summary'),
      shot('gramsentinel-overview.webp', 'Platform overview: patients, assessments, reports and alerts by village'),
      shot('gramsentinel-alerts.webp', 'Alerts: signal, severity, safety check, evidence sources, status and outcome'),
      shot('gramsentinel-evidence.webp', 'Source-by-source evidence: CHW, lab, pharmacy, PHC, school and weather'),
      shot('gramsentinel-signals.webp', 'Community health signals by category, with recent activity'),
    ],
  },
  {
    id: 'eventflow',
    name: 'EventFlow',
    tagline: 'Intelligent College Event Management Platform',
    icon: CalendarCheck,
    accent: '#c9a227',
    categories: ['Web', 'AI / DS'],
    tech: ['JavaScript', 'SQL', 'CSS', 'HTML', 'Markdown', 'JSON'],
    description:
      'Built a centralized platform for college events, registrations, and participants with QR-based attendance, scheduling, team management, certificates, and feedback. Integrated AI-powered event planning, recommendations, analytics, and responsive role-based access for students, organizers, and administrators.',
    features: [
      'Event creation and registration.',
      'QR-code attendance.',
      'Team and schedule management.',
      'Certificate management.',
      'AI-powered recommendations.',
      'Separate student, organizer, and administrator interfaces.',
    ],
    links: { repo: '', live: '' },
    screenshots: [
      shot('eventflow-landing.webp', 'Landing page for the AI-powered college event platform'),
      shot('eventflow-explore.webp', 'Student view: explore events with search and category filters'),
      shot('eventflow-student-home.webp', 'Student home: registrations, upcoming events and quick access to help'),
      shot('eventflow-event-details.webp', 'Event details: schedule, prizes, rules, FAQs and registration'),
      shot('eventflow-organizer-dashboard.webp', 'Organizer dashboard: events, participants, attendance and registration trend'),
    ],
  },
  {
    id: 'roadmind',
    name: 'RoadMind AI',
    tagline: 'AI-Powered Road Damage Detection & Safer Route Recommendation',
    icon: ScanSearch,
    accent: '#f7dc7a',
    categories: ['AI / DS'],
    tech: ['Python', 'Computer Vision', 'Machine Learning', 'GIS'],
    description:
      'Built an AI-powered road intelligence platform that detects and classifies road damage from images, predicts future deterioration, assesses severity, prioritizes maintenance, and visualizes road conditions on an interactive map. Recommends safer alternative routes using road-risk data.',
    features: [
      'Road damage detection.',
      'Image classification.',
      'Road deterioration prediction.',
      'Road severity analysis.',
      'Interactive GIS map.',
      'Safer route recommendations.',
    ],
    links: { repo: '', live: '' },
    screenshots: [
      shot('roadmind-welcome.webp', 'Welcome: choose the user app or the admin and road maintenance portal'),
      shot('roadmind-route.webp', 'Plan a safer route: compare live traffic, road condition and predicted risk on the map'),
      shot('roadmind-report.webp', 'Report a road problem: pothole, crack, flooding, accident, blocked road and more'),
    ],
  },
]

// An entry with `photos` gets a full-width card whose photos change one by one as the page scrolls; without
// photos it is a small card. A `featured` entry also lists the date, brief, project and team.
// Photos live in /public/achievements/. In `text`, wrap words in **two asterisks** to make them bold.
// `built.project` (a project id) opens that project's details; a real URL in `built.href` takes priority.
export const achievements = [
  {
    event: 'Health-a-thon 2026',
    featured: true,
    badge: 'Winner',
    date: { iso: '2026-11-28', label: '28 Nov 2026' },
    subtitle: 'Grand Finale · Koita Foundation × Koita Centre for Digital Health, IIT Bombay',
    brief: 'Maternal and Child Health Track.',
    built: { name: 'MaternaSync', href: '', project: 'maternasync' },
    team: { name: 'DADA', members: 'Dr. Lathika S, Darshan CS, Akshaya P & Andryan Durai' },
    text: 'Selected among the **Top 30 finalist teams** from **4,500+ registrations and 467 ideas**, we presented MaternaSync at the Grand Finale and won the **‘Rising Healthcare Innovators’ award** — a **₹1,00,000 Special Recognition prize.**',
    // the caption is also each photo's description for screen readers
    photos: [
      { src: '/achievements/healthathon-cheque.webp', caption: 'Team DADA with the ₹1,00,000 Special Recognition cheque at the Grand Finale' },
      { src: '/achievements/healthathon-college-team.webp', caption: 'Back at college with the prize cheque' },
      { src: '/achievements/healthathon-college-office.webp', caption: 'Team DADA with the cheque in a college office' },
      { src: '/achievements/healthathon-finalists.webp', caption: 'Event banner: Team DADA among the Top 10 finalists in Maternal & Child Health' },
      { src: '/achievements/healthathon-badge.webp', caption: 'Grand Finale badge: Dinesh G, Team DADA, IIT Bombay, 28 November 2026' },
    ],
  },
  {
    event: 'VMEDITHON V3.0',
    badge: 'Finalist',
    text: 'Selected as a finalist at VMEDITHON V3.0.',
    brief: 'GramSentinel – Multi-Agent Rural Health Warning System.',
    built: { name: 'GramSentinel', href: '', project: 'gramsentinel' },
    team: { members: 'Dinesh, Andryan Durai, Aakash, Ashwanth, Angelin Blessy' },
    photos: [
      { src: '/about/gramsentinel-hackathon.png', width: 421, height: 692, caption: 'Building at the venue' },
      { src: '/about/gramsentinel.jpeg', width: 1560, height: 878, caption: 'The team at work, with the system architecture on the tablet' },
    ],
  },
  {
    event: "CIH'26",
    badge: 'Finalist',
    text: "Selected as a finalist at CIH'26.",
    brief: 'SEVPS – Smart Emergency Vehicle Priority System.',
    built: { name: 'SEVPS', href: '', project: 'sevps' },
    team: { members: 'Dinesh G, Andryan Durai, Aakash, Akshaya P, Darshan CS' },
    photos: [
      { src: '/achievements/cih26-build.webp', width: 1400, height: 1090, caption: 'Working through the build around the laptops' },
      { src: '/achievements/cih26-team.webp', width: 1400, height: 788, caption: 'The team together' },
    ],
  },
]

export const experience = [
  {
    role: 'IoT Intern',
    company: 'Triz Technologies Pvt. Ltd.',
    icon: Cpu,
    start: { iso: '2025-12-17', label: '17 December 2025' },
    end: { iso: '2026-01-03', label: '3 January 2026' },
    points: [
      'Worked on IoT-based projects involving connected devices, sensors, and data-driven solutions.',
      'Gained hands-on experience in IoT technologies, device integration, and real-time data handling.',
      'Collaborated with the technical team to understand, develop, test, and troubleshoot IoT applications.',
    ],
  },
]
