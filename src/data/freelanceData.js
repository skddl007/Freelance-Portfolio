export const PROFILE = {
  name: 'Sandeep Kumar',
  handle: 'skddl007',
  brand: 'Sandeep.dev',
  role: 'Freelance Full-Stack & AI Systems Engineer',
  experienceYears: '2+ Years',
  availability: 'Available for Freelance Projects',
  location: 'Gurugram, India · Working Worldwide',
  timezone: 'IST (UTC+5:30) · Async & Overlap Friendly',
  email: 'saneeipk@gmail.com',
  phone: '+91 9982385483',
  whatsappUrl: 'https://wa.me/919982385483',
  githubUrl: 'https://github.com/skddl007',
  linkedinUrl: 'https://linkedin.com/in/sandeep-kumar-ddl',
  leetcodeUrl: 'https://leetcode.com/u/ddlsandeep/',
  resumeUrl: '/Sandeep_Kumar_Resume.pdf',
  avatarUrl: '/avatar.jpg',
};

export const FREELANCE_NUMBERS = [
  {
    value: '2+',
    unit: 'Years',
    label: 'Freelance Experience',
    detail: 'End-to-end SaaS, AI & web delivery',
    accent: 'indigo',
  },
  {
    value: '14',
    unit: 'Projects',
    label: 'Study Library Management',
    detail: 'Delivered SaaS & seat-booking systems',
    accent: 'cyan',
  },
  {
    value: '27',
    unit: 'Projects',
    label: 'Scan-to-Auto-Print',
    detail: 'QR print shop & desktop agent setups',
    accent: 'emerald',
  },
  {
    value: '8+',
    unit: 'Core Apps',
    label: 'AI, Voice & SaaS Builds',
    detail: 'NL2SQL, Vision OCR, RAG & EdTech',
    accent: 'violet',
  },
  {
    value: '200K+',
    unit: 'Records',
    label: 'Data Automated',
    detail: 'USPS pipelines & AI Map QA agents',
    accent: 'amber',
  },
  {
    value: '37%',
    unit: 'Saved',
    label: 'AI Inference Cost Cut',
    detail: 'Plus 30% faster API response latency',
    accent: 'rose',
  },
];

export const CALL_TOPICS = [
  {
    id: 'daily-task-audit',
    label: 'Automate Repetitive Daily Tasks',
    summary: 'Find the right AI tool or custom AI agent for your daily workflow',
  },
  {
    id: 'lead-whatsapp-agent',
    label: 'Stop Losing Leads · WhatsApp Auto-Reply',
    summary: '24/7 instant AI message replies, lead capture & auto follow-up',
  },
  {
    id: 'doctor-ai-receptionist',
    label: 'Doctor / Clinic Off-Duty AI Call Assistant',
    summary: 'Pick up missed patient calls after hours + book slots on WhatsApp',
  },
  {
    id: 'restaurant-qr-menu',
    label: 'Restaurant QR Menu & Table Ordering',
    summary: 'Scan-to-order digital menu, kitchen tickets & UPI/Razorpay checkout',
  },
  {
    id: 'custom-saas',
    label: 'Custom SaaS MVP / AI System',
    summary: 'Full-stack product build like LibraryConnekto, AutoPrint, or PKL AI',
  },
];

export const BUSINESS_SOLUTIONS = [
  {
    id: 'whatsapp-lead-agent',
    badge: 'Stop Losing Leads',
    title: 'WhatsApp & Message Auto-Reply Agent',
    painPoint: 'Losing high-intent leads because no one replies to WhatsApp or DM inquiries on time?',
    solution:
      '24/7 AI messaging agent that replies in under 5 seconds, answers pricing/service FAQs, qualifies leads, and schedules calls automatically.',
    impact: '0 missed inquiries · Instant 24/7 reply',
    accent: 'emerald',
    topicId: 'lead-whatsapp-agent',
    tags: ['WhatsApp API', 'AI Auto-Reply', 'Lead Capture', 'CRM Sync'],
  },
  {
    id: 'doctor-call-assistant',
    badge: 'For Doctors & Clinics',
    title: 'Off-Duty AI Call Assistant & Receptionist',
    painPoint: 'Receptionist off-duty or phone line busy? Patients call once and book with another clinic.',
    solution:
      'AI voice call assistant + WhatsApp automation agent that picks up after-hours calls naturally, shares clinic timings, and confirms appointments.',
    impact: '24/7 call pickup · Automated patient booking',
    accent: 'cyan',
    topicId: 'doctor-ai-receptionist',
    tags: ['AI Voice Agent', 'Whisper / TTS', 'WhatsApp Booking', 'Reminders'],
  },
  {
    id: 'restaurant-qr-order',
    badge: 'For Restaurants & Cafes',
    title: 'Restaurant QR Menu & Table Ordering',
    painPoint: 'Slow waiter order taking, printed menu reprints, and heavy aggregator commissions?',
    solution:
      'Customers scan a table QR code, browse a fast photo menu, place orders straight to the kitchen counter, and pay seamlessly via UPI or card.',
    impact: 'Faster table turnover · Zero commission',
    accent: 'amber',
    topicId: 'restaurant-qr-menu',
    tags: ['QR Menu', 'Live Cart', 'Kitchen Dashboard', 'UPI / Razorpay'],
  },
  {
    id: 'daily-efficiency-ai',
    badge: '15-Min AI Advisory',
    title: 'Daily Task Automation & Right AI Tooling',
    painPoint: 'Doing the same manual copy-paste, reporting, or ops task every single day?',
    solution:
      'Book a 15-min call — we tell you which ready AI tool solves it immediately, or deploy a custom AI agent built specifically around your team.',
    impact: '10× work efficiency · Save hours daily',
    accent: 'violet',
    topicId: 'daily-task-audit',
    tags: ['AI Tool Audit', 'Custom AI Agents', 'Playwright', 'LLM Workflows'],
  },
];

export const SERVICES = [
  {
    id: 'saas-mvp',
    number: '01',
    title: 'Full-Stack SaaS & MVP Builds',
    tagline: 'From raw idea to live, payment-ready product in 2–4 weeks.',
    turnaround: '2–4 Weeks Delivery',
    accent: 'indigo',
    deliverables: [
      'Multi-tenant FastAPI / Next.js architecture',
      'Razorpay, Cashfree & Stripe payment integration',
      'Concurrency-safe PostgreSQL & Redis/Celery queues',
      'AWS / Vercel / Docker CI/CD deployment + Android Capacitor',
    ],
    idealFor: 'Founders & SMBs launching revenue-generating SaaS',
    stack: ['FastAPI', 'React / Next.js', 'PostgreSQL', 'Razorpay', 'AWS'],
  },
  {
    id: 'ai-agents',
    number: '02',
    title: 'AI Agents, RAG & LLM Automation',
    tagline: 'Custom AI workflows engineered for accuracy, speed & lower token bills.',
    turnaround: '1–3 Weeks Delivery',
    accent: 'cyan',
    deliverables: [
      'NL2SQL analytics & schema-guarded database querying',
      'pgvector semantic search & private-data RAG chatbots',
      'Multimodal Vision OCR & OpenAI Whisper voice pipelines',
      'Multi-provider fallback & up to 37% inference cost optimization',
    ],
    idealFor: 'Teams automating manual ops, QA, support, or analytics',
    stack: ['LangGraph', 'LangChain', 'pgvector', 'Gemini / Groq', 'Whisper'],
  },
  {
    id: 'scale-modernize',
    number: '03',
    title: 'Backend Scaling & UI Modernization',
    tagline: 'Turn slow prototypes or messy codebases into fast, maintainable systems.',
    turnaround: '1–2 Weeks Sprint',
    accent: 'emerald',
    deliverables: [
      'React & TypeScript component refactoring & speed tuning',
      'API bottleneck removal, async workers & database locking',
      'Playwright scraping & automated data extraction pipelines',
      'Sentry monitoring, automated cleanup & clean documentation',
    ],
    idealFor: 'Growing products hitting bugs, latency, or tech debt',
    stack: ['TypeScript', 'React', 'Redis', 'Playwright', 'Docker'],
  },
];

export const FLAGSHIP_PROJECTS = [
  {
    id: 'libraryconnekto',
    flagshipCount: '14',
    flagshipLabel: 'Study Library Management Projects Delivered',
    title: 'Study Library Management · LibraryConnekto',
    subtitle: 'Two-Sided SaaS Marketplace, Seat Booking Engine & Android App',
    category: 'SaaS & Payments',
    clientContext: '14 Study Library Deployments',
    badge: 'Selected at iStart Rajasthan (Govt. of Rajasthan)',
    accent: 'cyan',
    description:
      'Delivered 14 Study Library Management deployments powered by a concurrency-safe SaaS platform connecting library owners and students with GPS attendance, real-time seat reservations, and automated Razorpay payments.',
    metrics: [
      { label: 'Projects Delivered', value: '14' },
      { label: 'Double-Bookings', value: '0' },
      { label: 'Platforms', value: 'Web + Android' },
    ],
    highlights: [
      'Delivered 14 tailored Study Library Management projects covering shift/seat allocation, student onboarding, and automated fee tracking.',
      'Eliminated concurrent seat double-booking using PostgreSQL row-level locking (`SELECT ... FOR UPDATE`) and Celery/Redis TTL hold expiration.',
      'Integrated live GPS attendance verification, owner revenue dashboards, Razorpay webhooks, and Android packaging via Capacitor on AWS EC2/RDS.',
    ],
    techStack: [
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'React.js',
      'Redis',
      'Celery',
      'AWS EC2/RDS',
      'Razorpay',
      'Capacitor',
    ],
    liveUrl: 'https://library-connekto-frontend-cs84.vercel.app/',
    architecture: {
      flow: [
        'React Web & Capacitor Android Client',
        'FastAPI + JWT Auth & Role Gateway',
        'PostgreSQL Row-Level Lock (`SELECT ... FOR UPDATE`)',
        'Celery + Redis Hold Expiry & Razorpay Webhooks',
      ],
      codeSnippetTitle: 'Concurrency-Safe Seat Reservation (SQLAlchemy + PostgreSQL)',
      codeLanguage: 'python',
      codeSnippet: `# Prevent double-booking under concurrent checkout requests
with db.begin():
    seat = (
        db.query(LibrarySeat)
        .filter(LibrarySeat.id == seat_id, LibrarySeat.library_id == lib_id)
        .with_for_update(nowait=False)  # PostgreSQL row lock
        .first()
    )
    if not seat or seat.status != "AVAILABLE":
        raise HTTPException(status_code=409, detail="Seat already reserved")

    seat.status = "LOCKED"
    booking = Booking(seat_id=seat.id, student_id=user.id, state="PENDING_PAYMENT")
    db.add(booking)

# Auto-release seat if payment isn't completed within 10 minutes
release_unpaid_booking.apply_async(args=[booking.id], countdown=600)`,
    },
  },
  {
    id: 'scantoautoprint',
    flagshipCount: '27',
    flagshipLabel: 'Scan-to-Auto-Print Projects Delivered',
    title: 'Scan-to-Auto-Print · ScantoAutoPrint',
    subtitle: 'Multi-Tenant QR Printing SaaS + Silent Windows Print Agent',
    category: 'SaaS & Payments',
    clientContext: '27 Print Shop Deployments',
    badge: 'Live SaaS + Desktop Agent',
    accent: 'emerald',
    description:
      'Rolled out 27 Scan-to-Auto-Print deployments where customers scan a shop QR code, upload documents, pay via Cashfree/cash, and an on-premise Windows agent claims jobs and prints silently without manual counter handling.',
    metrics: [
      { label: 'Projects Delivered', value: '27' },
      { label: 'Duplicate Prints', value: '0' },
      { label: 'File Auto-Purge', value: '30 min' },
    ],
    highlights: [
      'Delivered 27 Scan-to-Auto-Print shop setups with multi-tenant QR routing, Cashfree & cash reconciliation, and live job tracking.',
      'Engineered a lock-free job claiming queue using PostgreSQL `FOR UPDATE SKIP LOCKED` so shop agents never double-print.',
      'Built a lightweight Windows desktop agent using SumatraPDF for silent printing + automated 30-minute S3/tmp file expiration.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'React.js',
      'TypeScript',
      'AWS',
      'Cashfree',
      'SumatraPDF',
    ],
    liveUrl: 'https://scantoautoprint.shop',
    githubUrl: 'https://github.com/skddl007/AutoPrint',
    architecture: {
      flow: [
        'QR Scan -> React + TS Upload & Cashfree Checkout',
        'FastAPI + S3 Presigned Temporary Storage',
        'PostgreSQL Queue (`FOR UPDATE SKIP LOCKED`)',
        'Windows Print Agent -> Silent SumatraPDF Print',
      ],
      codeSnippetTitle: 'Lock-Free Print Job Claiming (`FOR UPDATE SKIP LOCKED`)',
      codeLanguage: 'sql',
      codeSnippet: `-- Multiple shop agents poll safely without duplicate printing
WITH next_job AS (
    SELECT id
    FROM print_jobs
    WHERE shop_id = :shop_id
      AND status = 'PAID_QUEUED'
    ORDER BY created_at ASC
    LIMIT 1
    FOR UPDATE SKIP LOCKED
)
UPDATE print_jobs
SET status = 'PRINTING', claimed_at = NOW(), agent_id = :agent_id
FROM next_job
WHERE print_jobs.id = next_job.id
RETURNING print_jobs.*;`,
    },
  },
];

export const ADDITIONAL_PROJECTS = [
  {
    id: 'kabaddiguru',
    title: 'KabaddiGuru · PKL Analytics',
    subtitle: 'AI Sports Analytics & NL2SQL Platform — Used by Puneri Paltan Data Analysts',
    category: 'AI & Vision Agents',
    clientContext: 'PKL · Puneri Paltan Analysts',
    badge: 'Delivered to PKL · Puneri Paltan',
    description:
      'Delivered to PKL (Pro Kabaddi League) and actively used by Puneri Paltan data analysts — an AI analytics platform enabling analysts and coaches to query player and match statistics in plain English with instant charts, verified SQL, and match video breakdowns.',
    metrics: [
      { label: 'Client / League', value: 'PKL' },
      { label: 'Used By', value: 'Puneri Paltan' },
      { label: 'Query Mode', value: 'English → SQL' },
    ],
    highlights: [
      'Delivered to PKL and used in production by Puneri Paltan data analysts for live match scouting and player performance analysis.',
      'Built schema-constrained LangChain NL2SQL pipelines with Pydantic validation and strict read-only query enforcement.',
      'Delivered a Next.js 15 analytics frontend with interactive Recharts dashboards, Radix UI, and match video streaming on Cloud Run.',
    ],
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'Pydantic', 'LangChain', 'Next.js', 'Cloud Run'],
    liveUrl: 'https://kabaddiguru-frontend.vercel.app',
    githubUrl: 'https://github.com/skddl007/kabaddiguru',
    secondaryGithubUrl: 'https://github.com/skddl007/Kabaddiguru_Frontend',
    architecture: {
      flow: [
        'Coach Natural Language Question',
        'LangChain Schema-Aware Prompt + Read-Only Guard',
        'Pydantic SQL Validator -> PostgreSQL Execution',
        'Next.js 15 + Recharts Live Analytics View',
      ],
      codeSnippetTitle: 'Schema-Constrained NL2SQL Verification Pipeline',
      codeLanguage: 'python',
      codeSnippet: `class AnalyticsQuery(BaseModel):
    natural_query: str
    season_id: Optional[int] = None

def execute_nl2sql(payload: AnalyticsQuery, db: Session) -> dict:
    sql = nl2sql_chain.invoke({
        "schema": KABADDI_SCHEMA_DDL,
        "question": payload.natural_query,
    }).strip()

    # Enforce read-only single SELECT execution before hitting PostgreSQL
    if not re.match(r"^SELECT\\b", sql, flags=re.IGNORECASE) or ";" in sql.rstrip(";"):
        raise HTTPException(status_code=400, detail="Only single SELECT queries permitted")

    rows = db.execute(text(sql)).mappings().all()
    return {"sql": sql, "rows": [dict(r) for r in rows]}`,
    },
  },
  {
    id: 'veda-ai',
    title: 'VedaAI Grade Assistant',
    subtitle: 'Multimodal Vision OCR Answer-Sheet Mapper & Auto-Grader',
    category: 'AI & Vision Agents',
    clientContext: 'EdTech AI Automation',
    badge: 'Gemini Vision + Groq',
    description:
      'Automated exam grading engine: upload a question paper and handwritten student sheet to extract questions, highlight exact answer bounding boxes on screen, and generate rubric-based scores & feedback.',
    metrics: [
      { label: 'Vision Pipeline', value: '2-Step OCR' },
      { label: 'Failover', value: 'Multi-Key' },
      { label: 'UI Precision', value: '% Bounding Box' },
    ],
    highlights: [
      'Engineered two-stage multimodal extraction and handwritten answer localization returning percentage bounding boxes.',
      'Built resilient multi-key Gemini rotation with automatic failover to Groq Llama 3.2 90B Vision on quota limits.',
    ],
    techStack: ['Python', 'FastAPI', 'Gemini Vision', 'Groq Vision', 'React 18', 'Tailwind', 'Docker'],
    liveUrl: 'https://veda-ai-question-answer-mapping.vercel.app',
    githubUrl: 'https://github.com/skddl007/Veda-Ai-Question-Answer-mapping',
    architecture: {
      flow: [
        'PDF / Scan Upload -> pypdfium2 High-DPI Render',
        'Step 1: Gemini Vision Question & Marks Extraction',
        'Step 2: Handwritten Answer Mapping + Grading (Groq Fallback)',
        'Split-Pane React Viewer with % Bounding-Box Overlays',
      ],
      codeSnippetTitle: 'Resilient Multimodal Key Rotation + Fallback',
      codeLanguage: 'python',
      codeSnippet: `def call_vision_with_fallback(images: list[Image], prompt: str) -> dict:
    for key in GEMINI_API_KEYS:
        try:
            return invoke_gemini_vision(api_key=key, images=images, prompt=prompt)
        except QuotaExceededError:
            continue  # Rotate seamlessly on rate limit

    return invoke_groq_vision(
        model="llama-3.2-90b-vision-preview",
        images=images,
        prompt=prompt,
    )`,
    },
  },
  {
    id: 'dhawani',
    title: 'Dhawani — AI Voice Assistant',
    subtitle: 'Cross-Platform Speech-to-AI Web & Android Assistant',
    category: 'AI & Vision Agents',
    clientContext: 'Consumer Voice AI',
    badge: 'Whisper + Groq + Android',
    description:
      'Low-latency voice assistant combining OpenAI Whisper transcription, Groq LLM reasoning, and Hugging Face Transformers inside a Dockerized FastAPI backend and Capacitor Android mobile app.',
    metrics: [
      { label: 'Speech Engine', value: 'Whisper' },
      { label: 'Inference', value: 'Groq LPU' },
      { label: 'Targets', value: 'Web + Android' },
    ],
    highlights: [
      'Delivered end-to-end voice capture, Whisper speech-to-text, and fast Groq conversational responses.',
      'Secured user sessions with OAuth + JWT across SQLite/MySQL persistence and Capacitor Android APK packaging.',
    ],
    techStack: ['Python', 'FastAPI', 'OpenAI Whisper', 'Groq', 'Transformers', 'Docker', 'Capacitor'],
    githubUrl: 'https://github.com/skddl007/Dhawani---AI-Assistant',
  },
  {
    id: 'eva-chatbot',
    title: 'EVA Semantic Assistant',
    subtitle: 'pgvector RAG Knowledge Retrieval & OAuth Chatbot',
    category: 'AI & Vision Agents',
    clientContext: 'Enterprise Knowledge RAG',
    badge: 'pgvector + LLaMA-3',
    description:
      'Semantic search knowledge assistant built with PostgreSQL `pgvector` embeddings, LLaMA-3 API custom prompting, and Google OAuth access control.',
    metrics: [
      { label: 'Vector DB', value: 'pgvector' },
      { label: 'LLM', value: 'LLaMA-3' },
      { label: 'Auth', value: 'Google OAuth' },
    ],
    highlights: [
      'Architected cosine-similarity retrieval pipelines over indexed documents using PostgreSQL `pgvector`.',
      'Built custom LLaMA-3 grounded prompt templates and secured REST endpoints with Google OAuth.',
    ],
    techStack: ['Python', 'pgvector', 'LLaMA-3 API', 'PostgreSQL', 'React.js', 'Google OAuth'],
  },
  {
    id: 'drive-your-self',
    title: 'Drive-Your-Self',
    subtitle: 'Full-Stack EdTech Practice & Streak Analytics Platform',
    category: 'Full-Stack & ML',
    clientContext: 'EdTech Web Platform',
    badge: 'Live on Vercel',
    description:
      'Interactive learning & interview-prep platform featuring curated problem tracks, daily streak analytics, topic/difficulty progress breakdowns, and Supabase PostgreSQL sync.',
    metrics: [
      { label: 'Backend', value: 'Supabase' },
      { label: 'Frontend', value: 'React + TS' },
      { label: 'Status', value: 'Live SaaS' },
    ],
    highlights: [
      'Designed responsive progress dashboards with topic mastery bars, streak tracking, and personal markdown notes.',
      'Implemented persistent user state with Supabase Auth and Row-Level Security on PostgreSQL.',
    ],
    techStack: ['TypeScript', 'React.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    liveUrl: 'https://drive-your-self.vercel.app',
    githubUrl: 'https://github.com/skddl007/Drive-Your-Self',
  },
  {
    id: 'iot-healthcare-fusion',
    title: 'IoT Healthcare Sensor Fusion',
    subtitle: 'Real-Time PyTorch LSTM Activity & Risk Classifier',
    category: 'Full-Stack & ML',
    clientContext: 'HealthTech ML Pipeline',
    badge: 'Live Streamlit App',
    description:
      'Deep learning healthcare analytics app classifying multi-sensor wearable time-series streams with a trained PyTorch LSTM model and flagging high-intensity risk signals.',
    metrics: [
      { label: 'Model', value: 'PyTorch LSTM' },
      { label: 'Input', value: 'Multi-Sensor' },
      { label: 'Interface', value: 'Streamlit' },
    ],
    highlights: [
      'Processed sliding time-series windows across multi-channel MHEALTH physiological sensor streams.',
      'Deployed an interactive diagnostic dashboard on Streamlit Cloud for instant evaluation.',
    ],
    techStack: ['Python', 'PyTorch', 'LSTM', 'Jupyter', 'Streamlit', 'Time-Series ML'],
    liveUrl: 'https://xasrxuqqrhqdhzhop4kxie.streamlit.app/',
    githubUrl: 'https://github.com/skddl007/Multi-Sensor-IoT-Healthcare-Data-Fusion',
  },
];

export const ALL_PROJECTS = [...FLAGSHIP_PROJECTS, ...ADDITIONAL_PROJECTS];

export const DELIVERY_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Fixed Scope',
    duration: 'Day 1–2',
    description:
      'We align on business goals, user flows, edge cases, and exact deliverables so there are zero surprise costs or scope drift.',
  },
  {
    step: '02',
    title: 'Architecture & Prototype',
    duration: 'Day 3–5',
    description:
      'I design the database schema, API contracts, AI prompt/eval pipeline, and interactive UI skeleton before heavy coding begins.',
  },
  {
    step: '03',
    title: 'Weekly Sprints & Live Staging',
    duration: 'Weekly Demos',
    description:
      'You get a live staging URL every few days to test real features on Vercel/AWS—complete with clean commits and async updates.',
  },
  {
    step: '04',
    title: 'Production Launch & Handover',
    duration: 'Launch + Support',
    description:
      'Full cloud deployment, monitoring (Sentry/logs), documentation, clean repository transfer, and post-launch support.',
  },
];

export const PEDIGREE_HISTORY = [
  {
    id: 'freelance-track',
    badge: '2+ Years Active',
    role: 'Independent Freelance Product & AI Engineer',
    org: 'Freelance · Global & India Clients / Founders',
    period: '2024 – Present (2+ Years)',
    summary:
      'End-to-end architecture, full-stack development, AI agent integration, and cloud deployment — including 14 Study Library Management deployments and 27 Scan-to-Auto-Print shop setups.',
    metrics: [
      { label: 'Experience', value: '2+ Years' },
      { label: 'Library Mgmt', value: '14 Projects' },
      { label: 'Auto-Print', value: '27 Projects' },
    ],
    highlights: [
      'Delivered 14 Study Library Management projects (LibraryConnekto) with Razorpay payments, PostgreSQL concurrency locking, and Android Capacitor builds.',
      'Rolled out 27 Scan-to-Auto-Print shop setups (ScantoAutoPrint) combining QR payments, lock-free queues, and silent Windows print agents.',
      'Delivered the KabaddiGuru AI NL2SQL sports analytics platform to PKL, actively used by Puneri Paltan data analysts.',
      'Built production AI systems spanning Vision OCR auto-graders, Whisper voice assistants, and pgvector RAG search.',
    ],
  },
  {
    id: 'beans-ai-2026',
    badge: 'Enterprise Pedigree',
    role: 'Software Engineer Intern (Backend & AI QA Agents)',
    org: 'Beans.ai · Noida',
    period: 'Jun 2026 – Aug 2026',
    summary:
      'Production-grade data standardization and AI QA agents operating across enterprise property datasets.',
    metrics: [
      { label: 'Addresses Normalized', value: '200,000+' },
      { label: 'USPS Variations', value: '8+ Rules' },
      { label: '3D Map Types', value: '5+ Validated' },
    ],
    highlights: [
      'Built rule-based address standardization pipelines processing 200,000+ records platform-wide across 8+ USPS variations.',
      'Engineered an AI-powered Map QA Agent validating 5+ 3D property map types for enterprise accounts (Rently, Redo).',
    ],
  },
  {
    id: 'tracxn-2025',
    badge: 'AI Cost & Speed',
    role: 'Automation Engineer Intern (AI & Cloud)',
    org: 'Tracxn · Bangalore',
    period: 'May 2025 – Aug 2025',
    summary:
      'Benchmarked foundation LLMs, slashed inference costs, and deployed GPU ML models on Google Cloud.',
    metrics: [
      { label: 'Inference Cost Cut', value: '37%' },
      { label: 'API Latency Drop', value: '30%' },
      { label: 'Manual Work Cut', value: '40%' },
    ],
    highlights: [
      'Benchmarked Qwen-30B, Kimi-K2, and Gemini Flash across 6+ evaluation tasks to optimize production cost and latency.',
      'Automated 6+ Playwright/BeautifulSoup + LLM extraction pipelines and deployed Dockerized GPU FastAPI services on GCP.',
    ],
  },
  {
    id: 'beans-ai-2024',
    badge: 'Frontend Scale',
    role: 'Software Engineer Intern (React Architecture)',
    org: 'Beans.ai · Bathinda',
    period: 'May 2024 – Aug 2024',
    summary:
      'Large-scale React.js refactoring and UI modularization across a production web application.',
    metrics: [
      { label: 'Files Refactored', value: '470+' },
      { label: 'Architecture', value: 'Modular UI' },
      { label: 'Code Quality', value: 'Unified CSS' },
    ],
    highlights: [
      'Refactored 470+ production React.js files, eliminating UI duplication and accelerating feature delivery.',
    ],
  },
];

export const TRUST_RECOGNITIONS = [
  {
    title: 'Delivered to PKL · Used by Puneri Paltan',
    issuer: 'Pro Kabaddi League Analytics',
    detail: 'Built and delivered KabaddiGuru AI NL2SQL analytics, actively used by Puneri Paltan data analysts.',
  },
  {
    title: 'iStart Rajasthan State-Level Selection',
    issuer: 'Government of Rajasthan',
    detail: 'Recognized at State Level for building and scaling Study Library Management (LibraryConnekto).',
  },
  {
    title: 'President, Founders Forum',
    issuer: 'Sitare University',
    detail: 'Leading student founders & builders shipping real startups and products.',
  },
  {
    title: '100% Merit B.Tech CS & ONGC Scholar',
    issuer: 'Sitare Foundation & ONGC',
    detail: 'Full tuition residential merit scholarship + ONGC Foundation undergraduate award.',
  },
];

export const GITHUB_REPOS = [
  {
    name: 'AutoPrint',
    description: 'Multi-tenant QR printing SaaS (27 deployments — FastAPI + React/TS + PostgreSQL + Windows print agent).',
    language: 'TypeScript',
    category: 'Full-Stack',
    githubUrl: 'https://github.com/skddl007/AutoPrint',
    liveUrl: 'https://scantoautoprint.shop',
    updated: 'Dec 2026',
  },
  {
    name: 'kabaddiguru',
    description: 'Delivered to PKL & used by Puneri Paltan data analysts — AI NL2SQL Kabaddi analytics on PostgreSQL & FastAPI.',
    language: 'Python',
    category: 'AI / ML',
    liveUrl: 'https://kabaddiguru-frontend.vercel.app',
    githubUrl: 'https://github.com/skddl007/kabaddiguru',
    updated: 'Dec 2026',
  },
  {
    name: 'Veda-Ai-Question-Answer-mapping',
    description: 'Multimodal Gemini Vision + Groq fallback grader mapping handwritten answer sheets with bounding boxes.',
    language: 'JavaScript',
    category: 'AI / ML',
    githubUrl: 'https://github.com/skddl007/Veda-Ai-Question-Answer-mapping',
    liveUrl: 'https://veda-ai-question-answer-mapping.vercel.app',
    updated: 'Aug 2026',
  },
  {
    name: 'Dhawani---AI-Assistant',
    description: 'Voice AI assistant powered by OpenAI Whisper, Groq, Transformers, FastAPI, Docker, and Capacitor.',
    language: 'Python',
    category: 'AI / ML',
    githubUrl: 'https://github.com/skddl007/Dhawani---AI-Assistant',
    updated: 'Sep 2026',
  },
  {
    name: 'Drive-Your-Self',
    description: 'DSA Practice Platform with SDE & Advanced Sheets, streak tracking, and Supabase backend.',
    language: 'TypeScript',
    category: 'Full-Stack',
    githubUrl: 'https://github.com/skddl007/Drive-Your-Self',
    liveUrl: 'https://drive-your-self.vercel.app',
    updated: 'Sep 2025',
  },
  {
    name: 'Multi-Sensor-IoT-Healthcare-Data-Fusion',
    description: 'LSTM-based MHEALTH sensor activity classifier and high-intensity risk detector deployed on Streamlit.',
    language: 'Jupyter Notebook',
    category: 'AI / ML',
    githubUrl: 'https://github.com/skddl007/Multi-Sensor-IoT-Healthcare-Data-Fusion',
    liveUrl: 'https://xasrxuqqrhqdhzhop4kxie.streamlit.app/',
    updated: 'May 2026',
  },
  {
    name: 'CricketAuction',
    description: 'Interactive real-time cricket player auction web application deployed on Vercel.',
    language: 'Python',
    category: 'Full-Stack',
    githubUrl: 'https://github.com/skddl007/CricketAuction',
    liveUrl: 'https://cricket-auction-teal.vercel.app',
    updated: 'Dec 2025',
  },
  {
    name: 'Founders_Forum',
    description: 'Community platform for Sitare University Founders Forum with Supabase auth, student & admin dashboards.',
    language: 'JavaScript',
    category: 'Full-Stack',
    githubUrl: 'https://github.com/skddl007/Founders_Forum',
    updated: 'Sep 2025',
  },
  {
    name: 'Loan-Approval-Prediction',
    description: 'End-to-end ML classification model with web interface hosted on Render.',
    language: 'HTML',
    category: 'AI / ML',
    githubUrl: 'https://github.com/skddl007/Loan-Approval-Prediction',
    liveUrl: 'https://loan-approval-prediction-ot0w.onrender.com/',
    updated: 'Nov 2024',
  },
];

export const TECH_STACK_MARQUEE_A = [
  'Python',
  'FastAPI',
  'Next.js 15',
  'React.js',
  'TypeScript',
  'PostgreSQL',
  'pgvector',
  'Redis + Celery',
  'Razorpay & Cashfree',
];

export const TECH_STACK_MARQUEE_B = [
  'LangGraph',
  'LangChain',
  'Gemini Vision',
  'Groq LPU',
  'OpenAI Whisper',
  'AWS EC2 & RDS',
  'GCP Cloud Run',
  'Docker',
  'Capacitor Android',
];
