/* ------------------------------------------------------------------
   EDIT THIS FILE to make the site yours.
   Images: leave as '' to use the artwork drawn in code, or give a path
   such as 'images/me.png' (use a cut-out PNG for the portrait).
   Opening index.html by double-click? Some browsers block local images
   in WebGL, so preview with:  npx serve .
------------------------------------------------------------------- */
window.CONFIG = {
  name: 'Dinesh G',
  role: 'Full-Stack Developer / AI Builder',
  eyebrow: 'Portfolio 2026',
  tagline: 'Building intelligent software that solves real problems.',
  loaderLine: 'The developer who turns ideas into software',
  loaderGlow: ['developer', 'ideas', 'software'],

  email: 'dineshsekar6618@gmail.com',
  phone: '+91 95970 26618',
  whatsapp: '919597026618',          // digits only, with country code
  location: 'Chennai, India',
  formEndpoint: '',                  // e.g. a Formspree URL; empty opens the visitor's email app

  images: { hero: '', portrait: '' },

  socials: [
    { label: 'GitHub', url: 'https://github.com/Dinesh6618' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dinesh6618/' },
  ],

  stats: [
    { value: 7, label: 'Projects', suffix: '+' },
    { value: 3, label: 'Internships', suffix: '+' },
    { value: 3, label: 'Hackathon honours', suffix: '+' },
  ],

  // image is the card cover ('' draws one); shots are the pictures in the pop-up.
  projects: [
    {
      "title": "MaternaSync",
      "tagline": "AI-Powered Maternal Healthcare Coordination Platform",
      "tags": [
        "React",
        "TypeScript",
        "FastAPI",
        "SQLite",
        "LangGraph",
        "Whisper",
        "PyMuPDF"
      ],
      "text": "Developed a multi-role maternal healthcare platform connecting patients, caregivers and doctors through health check-ins, care coordination, clinical reference management and AI-assisted workflows. Implemented rule-based check-in validation, searchable medical references with PDF page-level retrieval, and speech-to-text support to improve healthcare information accessibility and continuity of care. Won the ‘Rising Healthcare Innovators’ award at Health-a-thon 2026.",
      "repo": "",
      "live": "",
      "image": "images/projects/healthathon-cheque.webp",
      "shots": [
        {
          "src": "images/projects/healthathon-cheque.webp",
          "caption": "Team DADA with the ₹1,00,000 Special Recognition cheque at the Grand Finale"
        },
        {
          "src": "images/projects/healthathon-college-team.webp",
          "caption": "Back at college with the prize cheque"
        },
        {
          "src": "images/projects/healthathon-college-office.webp",
          "caption": "Team DADA with the cheque in a college office"
        }
      ]
    },
    {
      "title": "Ghost Evidence",
      "tagline": "Explainable AI Framework for Digital Forensic Event Reconstruction",
      "tags": [
        "Python",
        "Django",
        "scikit-learn",
        "NumPy",
        "SciPy",
        "SQLite",
        "JavaScript"
      ],
      "text": "Co-developed a digital forensics platform that reconstructs events when primary evidence is missing, such as deleted chats or cleared browser history. Implemented hybrid inference combining forensic rules, temporal reasoning, machine learning and Bayesian scoring to estimate whether an event happened and when. Added missing-evidence analysis, plain-language explanations, SHA-256 provenance and a hash-chained audit trail to support examiner review. Evaluated on controlled simulated cases.",
      "repo": "",
      "live": "",
      "image": "images/projects/aifb-team.webp",
      "shots": [
        {
          "src": "images/projects/aifb-podium.webp",
          "caption": "At the podium at AIFB 2026"
        },
        {
          "src": "images/projects/aifb-banner.webp",
          "caption": "Beside the AIFB 2026 conference banner"
        },
        {
          "src": "images/projects/aifb-certificate.webp",
          "caption": "Receiving the presentation certificate"
        },
        {
          "src": "images/projects/aifb-team.webp",
          "caption": "The team with the certificate"
        },
        {
          "src": "images/projects/aifb-campus.webp",
          "caption": "IIT Dharwad, the conference venue"
        }
      ]
    },
    {
      "title": "CLICK",
      "tagline": "Programming Using C Learning Platform",
      "tags": [
        "JavaScript",
        "Supabase",
        "Cloudflare Workers",
        "VS Code Extension API"
      ],
      "text": "Built a C-learning platform for college students with microlearning, tests, and progress tracking. Shipped as a PWA, Windows executable, Android APK, and TypeScript VS Code extension for in-editor practice, backed by Supabase PostgreSQL and session authentication on Cloudflare Workers. Rolled out live to 450+ students.",
      "repo": "",
      "live": "",
      "image": "images/projects/click-home.webp",
      "shots": [
        {
          "src": "images/projects/click-home.webp",
          "caption": "Home: welcome hero and the learning path"
        },
        {
          "src": "images/projects/click-lesson.webp",
          "caption": "Microlearning lesson: the three parts of a for loop"
        },
        {
          "src": "images/projects/click-fill-code.webp",
          "caption": "Chapter test: fill in the missing parts of a C program"
        },
        {
          "src": "images/projects/click-test-complete.webp",
          "caption": "Chapter test complete with XP awarded"
        },
        {
          "src": "images/projects/click-practice.webp",
          "caption": "Practice problem with sample input/output, opened in VS Code"
        }
      ]
    },
    {
      "title": "SEVPS",
      "tagline": "Smart Emergency Vehicle Priority System",
      "tags": [
        "Django",
        "DRF",
        "Django Channels",
        "PostgreSQL/PostGIS",
        "React",
        "Docker"
      ],
      "text": "Developed a real-time emergency vehicle platform providing ambulance traffic-signal priority, fastest routing over PostGIS spatial data, and live hospital readiness tracking. Included admin, driver, paramedic, and hospital dashboards with WebSocket updates, push notifications, and explainable ML estimators.",
      "repo": "",
      "live": "",
      "image": "images/projects/sevps-operations-map.webp",
      "shots": [
        {
          "src": "images/projects/sevps-operations-map.webp",
          "caption": "Operations map: live ambulances, signals and traffic flow"
        },
        {
          "src": "images/projects/sevps-analytics.webp",
          "caption": "Admin analytics: response-time and demand charts"
        },
        {
          "src": "images/projects/sevps-hospital.webp",
          "caption": "Hospital dashboard: readiness, resources and inbound ambulance alerts"
        },
        {
          "src": "images/projects/sevps-paramedic.webp",
          "caption": "Paramedic app: recommended hospital selection"
        },
        {
          "src": "images/projects/sevps-driver.webp",
          "caption": "Driver app: navigation with green-corridor signals ahead"
        }
      ]
    },
    {
      "title": "GramSentinel",
      "tagline": "Multi-Agent Rural Health Warning System",
      "tags": [
        "React",
        "TypeScript",
        "Django REST",
        "PostgreSQL",
        "Django Channels",
        "WebSockets"
      ],
      "text": "Developed a multi-agent rural healthcare platform connecting ASHA/health-worker observations with community-level early-warning intelligence. Combined individual RuralCare decision support, multi-source signal correlation, deterministic safety verification, real-time dashboards, and human-led investigation.",
      "repo": "",
      "live": "",
      "image": "images/projects/gramsentinel-worker-portal.webp",
      "shots": [
        {
          "src": "images/projects/gramsentinel-worker-portal.webp",
          "caption": "RuralCare worker portal: assessments, triage and community symptom summary"
        },
        {
          "src": "images/projects/gramsentinel-overview.webp",
          "caption": "Platform overview: patients, assessments, reports and alerts by village"
        },
        {
          "src": "images/projects/gramsentinel-alerts.webp",
          "caption": "Alerts: signal, severity, safety check, evidence sources, status and outcome"
        },
        {
          "src": "images/projects/gramsentinel-evidence.webp",
          "caption": "Source-by-source evidence: CHW, lab, pharmacy, PHC, school and weather"
        },
        {
          "src": "images/projects/gramsentinel-signals.webp",
          "caption": "Community health signals by category, with recent activity"
        }
      ]
    },
    {
      "title": "EventFlow",
      "tagline": "Intelligent College Event Management Platform",
      "tags": [
        "JavaScript",
        "SQL",
        "CSS",
        "HTML",
        "Markdown",
        "JSON"
      ],
      "text": "Built a centralized platform for college events, registrations, and participants with QR-based attendance, scheduling, team management, certificates, and feedback. Integrated AI-powered event planning, recommendations, analytics, and responsive role-based access for students, organizers, and administrators.",
      "repo": "",
      "live": "",
      "image": "images/projects/eventflow-landing.webp",
      "shots": [
        {
          "src": "images/projects/eventflow-landing.webp",
          "caption": "Landing page for the AI-powered college event platform"
        },
        {
          "src": "images/projects/eventflow-explore.webp",
          "caption": "Student view: explore events with search and category filters"
        },
        {
          "src": "images/projects/eventflow-student-home.webp",
          "caption": "Student home: registrations, upcoming events and quick access to help"
        },
        {
          "src": "images/projects/eventflow-event-details.webp",
          "caption": "Event details: schedule, prizes, rules, FAQs and registration"
        },
        {
          "src": "images/projects/eventflow-organizer-dashboard.webp",
          "caption": "Organizer dashboard: events, participants, attendance and registration trend"
        }
      ]
    },
    {
      "title": "RoadMind AI",
      "tagline": "AI-Powered Road Damage Detection & Safer Route Recommendation",
      "tags": [
        "Python",
        "Computer Vision",
        "Machine Learning",
        "GIS"
      ],
      "text": "Built an AI-powered road intelligence platform that detects and classifies road damage from images, predicts future deterioration, assesses severity, prioritizes maintenance, and visualizes road conditions on an interactive map. Recommends safer alternative routes using road-risk data.",
      "repo": "",
      "live": "",
      "image": "images/projects/roadmind-welcome.webp",
      "shots": [
        {
          "src": "images/projects/roadmind-welcome.webp",
          "caption": "Welcome: choose the user app or the admin and road maintenance portal"
        },
        {
          "src": "images/projects/roadmind-route.webp",
          "caption": "Plan a safer route: compare live traffic, road condition and predicted risk on the map"
        },
        {
          "src": "images/projects/roadmind-report.webp",
          "caption": "Report a road problem: pothole, crack, flooding, accident, blocked road and more"
        }
      ]
    }
  ],

  about: {
    heading: 'Building practical technology with AI and software',
    highlight: 'AI',
    bio: [
      'Pre-final-year B.Tech (AI & Data Science) student at Rajalakshmi Engineering College. Passionate about problem-solving, hackathons, and building practical technology solutions. Part of the team awarded Rising Healthcare Innovators special recognition at Health-a-thon 2026, IIT Bombay. Co-author of Ghost Evidence, presented at AIFB 2026, IIT Dharwad.',
    ],
    cards: [
      { title: 'AI / DS', text: 'Data science, machine learning and AI-powered data analysis.' },
      { title: 'Data-driven apps', text: 'Applications that turn data into useful decisions.' },
      { title: 'Web & software', text: 'Full-stack products with APIs, databases and cloud services.' },
      { title: 'Hackathons', text: 'Building practical solutions to real-world problems.' },
    ],
    photo: 'images/dinesh-portrait.jpeg',   // '' shows the drawn artwork
    moments: [
      { title: 'MaternaSync', caption: 'Health-a-thon 2026', src: 'images/moments/healthathon.jpg', position: '46% 50%', alt: 'Four members of Team DADA holding a ₹1,00,000 Special Recognition cheque at the Health-a-thon 2026 entrance', description: 'Built MaternaSync with Team DADA for the Maternal and Child Health track of Health-a-thon 2026, by Koita Foundation and the Koita Centre for Digital Health, IIT Bombay. Selected among the Top 30 finalist teams from 4,500+ registrations and 467 ideas, and won the ‘Rising Healthcare Innovators’ award, a ₹1,00,000 Special Recognition prize.' },
      { title: 'CLICK', caption: 'Speaking to students', src: 'images/moments/workshop-talk.webp', position: '50% 72%', alt: 'Speaking into a microphone in front of a classroom of students working on laptops', description: 'Developed CLICK, a C-learning platform by Team DADA, deployed across all 7 first-year AI & DS sections at Rajalakshmi Engineering College. Features include microlearning, chapter tests, coding practice, and progress tracking, with support for PWA, Windows, Android, and a VS Code extension. Built using Supabase PostgreSQL and Cloudflare Workers with zero department budget.' },
      { title: 'SEVPS', caption: 'Hands-on session', src: 'images/moments/hands-on-session.webp', position: '50% 50%', alt: 'A group of students gathered around laptops and electronics at a hands-on session', description: 'Developed SEVPS (Smart Emergency Vehicle Priority System), an AI-powered platform designed to reduce ambulance delays through intelligent routing, traffic-signal priority, congestion prediction, and hospital readiness tracking. Implemented role-based dashboards, real-time WebSocket updates, push notifications, and GIS-based routing using PostGIS. Shortlisted through multiple evaluation rounds at CIH’26, a 24-hour national hackathon among 800+ participating teams.' },
      { title: 'GramSentinel', caption: 'VMEDITHON V3.0 finalist', src: 'images/moments/gramsentinel-hackathon.png', position: '50% 50%', alt: 'Dinesh working on a laptop at the VMEDITHON V3.0 hackathon', description: 'Developed GramSentinel, an AI-powered, multi-agent rural healthcare early-warning system combining community signals and individual health insights to identify potential health risks. Integrated human-in-the-loop review, evidence-based risk assessment, scenario replay, and What-If simulation for informed decision-making. Proudly emerged as a finalist at VMEDITHON V3.0, a 24-hour hackathon.' },
    ],
    education: [
      { years: '2024 – 2028', status: 'Pursuing', school: 'Rajalakshmi Engineering College, Chennai', program: 'B.Tech. Artificial Intelligence & Data Science' },
      { years: '2024', status: 'Completed', school: 'Elite School, Chennai', program: 'Higher Secondary Education' },
    ],
  },

  research: {
    "number": "PAPER 01",
    "status": "PRESENTED · AIFB 2026",
    "meta": [
      "AIFB 2026",
      "2ND INTERNATIONAL CONFERENCE ON AI FOR FORENSICS AND BIOMETRICS",
      "IIT DHARWAD"
    ],
    "reference": "DECISION BCT 2024",
    "title": "Ghost Evidence: An Explainable Framework for Digital Evidence Correlation and Event Reconstruction from Missing Primary Evidence",
    "authors": [
      {
        "name": "Andryan Durai Jebin"
      },
      {
        "name": "Darshan C S"
      },
      {
        "name": "Akshaya P"
      },
      {
        "name": "Dinesh G",
        "highlight": true
      }
    ],
    "affiliation": "Rajalakshmi Engineering College",
    "description": "Co-developed a digital forensics platform that reconstructs events when primary evidence is missing, such as deleted chats or cleared browser history. Implemented hybrid inference combining forensic rules, temporal reasoning, machine learning and Bayesian scoring to estimate whether an event happened and when. Added missing-evidence analysis, plain-language explanations, SHA-256 provenance and a hash-chained audit trail to support examiner review. Evaluated on controlled simulated cases: F1 0.798 on 960 held-out cases, against 0.778 for the ML model alone and 0.585 for a rule-based baseline.",
    "abstract": "When the primary artifact has been deleted or overwritten, Ghost Evidence reconstructs the probable digital event and its time interval from the secondary traces that survive. It combines a forensic rule layer, temporal reasoning, interpretable machine-learning correlation, and Bayesian-style evidence aggregation.",
    "contributions": [
      "Formal problem definition",
      "Evidence-source taxonomy with reliability weighting",
      "Expected-trace-absence feature",
      "Controlled evidence-removal evaluation",
      "Forensic-validity & governance analysis"
    ],
    "tech": [
      "Python",
      "Django",
      "scikit-learn",
      "NumPy",
      "SciPy",
      "SQLite",
      "JavaScript"
    ],
    "photos": [
      {
        "src": "images/research/aifb-podium.webp",
        "caption": "At the podium at AIFB 2026",
        "position": "50% 23%"
      },
      {
        "src": "images/research/aifb-banner.webp",
        "caption": "Beside the AIFB 2026 conference banner",
        "position": "50% 50%"
      },
      {
        "src": "images/research/aifb-certificate.webp",
        "caption": "Receiving the presentation certificate",
        "position": "50% 40%"
      },
      {
        "src": "images/research/aifb-team.webp",
        "caption": "The team with the certificate",
        "position": "50% 50%"
      },
      {
        "src": "images/research/aifb-campus.webp",
        "caption": "IIT Dharwad, the conference venue",
        "position": "50% 43%"
      }
    ],
    "figure": {
      "src": "images/research/ghost-evidence-fig1.webp",
      "alt": "Framework diagram. Surviving secondary traces (event logs, prefetch, registry, thumbnails, cloud sync) pass through four layers: L1 Forensic rules, L2 Temporal reasoning, L3 Interpretable ML correlation and L4 Bayesian-style aggregation. The primary artifact is marked deleted, and the output is the probable event and time interval.",
      "caption": "FIG. 1 — Surviving secondary traces pass through four reasoning layers to recover the deleted event and when it happened."
    }
  },

  internships: [
    {
      role: 'Intern',
      company: 'SP Engineers Autotech India Private Limited',
      dates: 'Ongoing',
      points: [
        'JobWorks \u2013 manufacturing marketplace (React \u00b7 Express \u00b7 SQLite).',
        'Lead contributor on buyer, provider and staff portals that connect businesses with workshops that have free machine time, in English, Tamil, Hindi and Telugu.',
      ],
    },
    {
      role: 'AR/VR Intern',
      company: 'TANSAM',
      dates: 'Jul \u2013 Aug 2026',
      points: [
        'Completed an internship programme on AR/VR content creation and application development at the Tamil Nadu Smart and Advanced Manufacturing Centre.',
      ],
    },
    {
      role: 'IoT Intern',
      company: 'Trios Technology Ltd',
      dates: 'Dec 2025 \u2013 Jan 2026',
      points: [
        'Worked on IoT tasks, gaining exposure to connected devices, data handling and application workflows.',
      ],
    },
  ],

  achievements: [
    {
      "event": "Health-a-thon 2026",
      "badge": "Special Recognition",
      "featured": true,
      "date": "28 Nov 2026",
      "subtitle": "Grand Finale · Koita Foundation × Koita Centre for Digital Health, IIT Bombay",
      "brief": "Maternal and Child Health Track.",
      "project": "MaternaSync",
      "team": "DADA: Dr. Lathika S, Darshan CS, Akshaya P & Andryan Durai",
      "text": "Selected among the **Top 30 finalist teams** from **4,500+ registrations and 467 ideas**, we presented MaternaSync at the Grand Finale and won the **‘Rising Healthcare Innovators’ award** — a **₹1,00,000 Special Recognition prize.**",
      "photos": [
        {
          "src": "images/achievements/healthathon-cheque.webp",
          "caption": "Team DADA with the ₹1,00,000 Special Recognition cheque at the Grand Finale"
        },
        {
          "src": "images/achievements/healthathon-college-team.webp",
          "caption": "Back at college with the prize cheque"
        },
        {
          "src": "images/achievements/healthathon-college-office.webp",
          "caption": "Team DADA with the cheque in a college office"
        },
        {
          "src": "images/achievements/healthathon-finalists.webp",
          "caption": "Event banner: Team DADA among the Top 10 finalists in Maternal & Child Health"
        },
        {
          "src": "images/achievements/healthathon-badge.webp",
          "caption": "Grand Finale badge: Dinesh G, Team DADA, IIT Bombay, 28 November 2026"
        }
      ]
    },
    {
      "event": "VMEDITHON V3.0",
      "badge": "Finalist",
      "featured": false,
      "date": "",
      "subtitle": "VIT Chennai",
      "brief": "GramSentinel – Multi-Agent Rural Health Warning System.",
      "project": "GramSentinel",
      "team": "Dinesh, Andryan Durai, Aakash, Ashwanth, Angelin Blessy",
      "text": "Selected as a finalist at VMEDITHON V3.0.",
      "photos": [
        {
          "src": "images/achievements/gramsentinel-hackathon.png",
          "caption": "Building at the venue"
        },
        {
          "src": "images/achievements/gramsentinel.jpeg",
          "caption": "The team at work, with the system architecture on the tablet"
        }
      ]
    },
    {
      "event": "CIH'26",
      "badge": "Finalist",
      "featured": false,
      "date": "",
      "subtitle": "Rathinam Techzone, Coimbatore",
      "brief": "SEVPS – Smart Emergency Vehicle Priority System.",
      "project": "SEVPS",
      "team": "Dinesh G, Andryan Durai, Aakash, Akshaya P, Darshan CS",
      "text": "Selected as a finalist at CIH'26.",
      "photos": [
        {
          "src": "images/achievements/cih26-build.webp",
          "caption": "Working through the build around the laptops"
        },
        {
          "src": "images/achievements/cih26-team.webp",
          "caption": "The team together"
        }
      ]
    }
  ],

  skills: [
    { name: 'Languages', tools: 'Python, C, C++, Java, JavaScript, TypeScript, SQL' },
    { name: 'Frontend', tools: 'React, HTML5, CSS3, Bootstrap' },
    { name: 'Backend & APIs', tools: 'Django, Django REST Framework, Django Channels, FastAPI, WebSockets, Meta WhatsApp Cloud API' },
    { name: 'Databases', tools: 'PostgreSQL, PostGIS, MySQL, MongoDB, SQLite, Supabase' },
    { name: 'AI / ML', tools: 'Machine Learning, Neural Networks, Variational Autoencoders, NLP, LLM Integration (Groq, OpenAI-compatible APIs), RAG, LangGraph, Prompt Engineering, Explainable AI, Whisper, ONNX Runtime, scikit-learn' },
    { name: 'Data', tools: 'Apache Spark (PySpark), NumPy, pandas, PyMuPDF' },
    { name: 'DevOps & Tools', tools: 'Docker, Git, GitHub, Render, Cloudflare Workers, VS Code Extension API' },
  ],
};
