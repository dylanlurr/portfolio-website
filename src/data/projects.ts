export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  hoverColors: { background: string; text: string };
  role?: string;
  industry?: string[];
  tags: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
  links: {
    live?: string;
    repo?: string;
    case_study?: string;
    pitch_deck?: string;
    demo_video?: string;
    prototype?: string;
    buidl?: string;
  };
  category: 'frontend' | 'ai' | 'quant' | 'fullstack';
  date: string;
  caseStudy?: {
    briefDescription?: string;
    persona?: string;
    problemDefinition?: string;
    solutions?: string;
    featuresScope?: string;
    developmentProcess?: string;
  };
}

export const projects: Project[] = [
  {
    id: 'medivio',
    hoverColors: { background: '#5aa2df', text: '#ffffff' },
    summary: 'Bringing everyday healthcare into one place.',
    title: 'MediVio',
    description: 'A comprehensive digital health platform developed by Team ReViLan that addresses fragmented healthcare services through AI camera diagnostics, online consultations, digital medical records, and vaccination management. Features hospital reservations and emergency services, creating a holistic health ecosystem with a SUS score of 78 (Good to Excellent) while supporting Indonesia\'s digital healthcare adoption and UN SDGs.',
    image: '/project-images/medivio/figma-product-mockup.jpeg',
    role: 'UI/UX Designer',
    industry: ['Healthcare'],
    tags: ['Figma', 'UI/UX Design', 'Prototyping', 'Canva', 'Video Editing', 'Healthcare'],
    metrics: [
      { label: 'SUS Score', value: '78/100' },
      { label: 'Rating', value: 'Good to Excellent' },
      { label: 'Year', value: '2024' }
    ],
    links: {
      case_study: '/work/medivio',
      pitch_deck: 'https://www.canva.com/design/DAGOpzeSjnw/R51MuV78NtoaZccAXcC0Kg/view?utm_content=DAGOpzeSjnw&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=he7e1455bd9',
      prototype: 'https://www.figma.com/proto/5jOL4j4Oo8NLLhnxa9MKGk/HighFidelity_Medivio_TeamReViLan?node-id=0-1&t=BWVBZQQYtvX45soo-1'
    },
    category: 'frontend',
    date: '2024',
    caseStudy: {
      briefDescription: 'Medivio is a consumer health super-app that centralizes access to care—AI Camera for wound triage, online doctor consults, integrated digital medical records, vaccination management (with Maps), hospital reservations, and ambulance access—to deliver faster, more reliable, lower-friction healthcare.',
      persona: 'Persona: Sarah Widjaja (40), Project Manager—Jakarta. Needs quick pediatric skin triage, flexible consults, trustworthy info, and emergency readiness. Journey: AI Camera triage → online consult → records saved → vaccination locator via Maps → standby ambulance pathway. Pain points: time scarcity, distrust of inconsistent apps, emergency anxiety.',
      problemDefinition: 'Users face fragmented health journeys: difficulty finding accurate medical information, scattered records across facilities, limited vaccination access info, and emergency responsiveness concerns—amplified by connectivity dependence and data-security sensitivities.',
      solutions: 'AI Camera for rapid, advisory triage and care guidance. Digital Medical Records integrated with consult workflows for single-source access. Vaccination Module with schedule tracking + Google Maps integration for nearby sites. Teleconsult + e-prescription logistics, hospital reservation, ambulance access for end-to-end continuity.',
      featuresScope: 'Core surface area called out in the deck: online doctor consultation, health tracking, online pharmacy, digital medical records, AI Camera, vaccination & immunization (Maps), hospital reservation, ambulance. Positioning: comprehensive feature set with integrated records + consults.',
      developmentProcess: 'Design Thinking pipeline—Empathize → Define → Ideate → Prototype → Test—drives the workflow; outputs include low-/high-fidelity prototypes, a demo, and SUS-based usability validation scoring 78 ("Good–Excellent").'
    }
  },
  {
    id: 'meth-math-solver',
    hoverColors: { background: '#7ca3a0', text: '#ffffff' },
    summary: 'Turning handwritten math into step-by-step solutions.',
    title: 'Meth',
    description: 'A machine learning project that assists students in solving handwritten mathematical problems through intelligent, step-by-step solutions. Combines computer vision and symbolic computation using CNN for symbol recognition, OCR for text conversion, and SymPy for computation. Addresses learning challenges in Indonesian mathematics education by providing interactive problem-solving support for arithmetic, algebra, and geometry.',
    image: '/project-images/meth/meth-product-mockup.jpeg',
    role: 'Machine Learning Engineer',
    industry: ['Education'],
    tags: ['Python', 'CNN', 'OCR', 'SymPy', 'Machine Learning', 'Computer Vision', 'Education'],
    metrics: [
      { label: 'Topics', value: 'Arithmetic, Algebra, Geometry' },
      { label: 'Technology', value: 'CNN + OCR + SymPy' },
      { label: 'Year', value: '2025' }
    ],
    links: {
      repo: 'https://github.com/ve11yn/Meth',
      pitch_deck: 'https://www.canva.com/design/DAGpxxWvnYw/rHnpesbghYCBDjO8KVP1Pg/view?utm_content=DAGpxxWvnYw&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h8c5ec079e5',
      demo_video: 'https://drive.google.com/file/d/1R9pDKK5SaYBscGYFUVyHz0iMV-KAwC8a/view'
    },
    category: 'ai',
    date: '2025',
    caseStudy: {
      briefDescription: 'Handwritten math-solver web app: users upload a photo, a CNN/OCR stack recognizes the expression, a symbolic engine computes and returns the result with step-by-step workings, surfaced via a lightweight web UI. Repo signals a Python/Jupyter core with TypeScript components and Vercel config; live endpoint referenced in the repo.',
      persona: 'User story: a student snaps "2x + 5 = 15"; flow = upload → OCR/CNN parse → solve → display steps and final answer. The system design explicitly targets this upload-to-answer path.',
      problemDefinition: 'Learning gap: Indonesian students struggle with math mastery; PISA 2018 shows Indonesia ranked 72/78 with an average score of 379 vs OECD 489. Technical gap: generic OCR struggles with math-specific symbols in handwritten form, driving errors before solving can even start.',
      solutions: 'Perception: OCR + CNN for handwritten symbol recognition; training aligned to CROHME-style datasets. Reasoning: SymPy to execute symbolic math and auto-generate solution steps. Implementation: Tesseract for baseline OCR with optional Mathpix integration; web UI served via Flask. Delivery: repository includes Jupyter/Python and TypeScript, with Vercel deployment metadata and a published site link.',
      featuresScope: 'Core UX: upload photo → parse expression → show result + step-by-step working. Content coverage (initial): basic arithmetic, introductory algebra, foundational geometry aligned to local secondary curriculum. Tech envelope: CNN for symbols, OCR (Tesseract/optional Mathpix), SymPy solver, simple web front end; repo languages show Jupyter/Python and TypeScript.',
      developmentProcess: 'Data → preprocessing → modeling → system design → implementation → evaluation. Specifically: collect diverse handwritten problem images; denoise/contrast to boost OCR; train CNN for symbol recognition; implement OCR→parser→solver pipeline; expose via Flask; evaluate on two axes—OCR accuracy and correctness of computed solutions against ground truth.'
    }
  },
  {
    id: 'iris-recognition-app',
    hoverColors: { background: '#264d6c', text: '#ffffff' },
    summary: 'Turning visual information into spoken feedback.',
    title: 'IRIS',
    description: 'An AI-powered mobile application designed to enhance independence and quality of life for elderly individuals and people with visual impairments. Integrates computer vision, OCR, and text-to-speech to enable users to recognize objects, read text, and receive real-time voice feedback. Built with Flutter, YOLOv11, Google Cloud Vision, and Firebase, optimized for mid-to-low-end Android devices with offline support to ensure broader accessibility in Indonesia.',
    image: '/project-images/iris/iris-product-mockup.jpeg',
    role: 'Computer Vision Developer',
    industry: ['Accessibility'],
    tags: ['Flutter', 'YOLOv11', 'Google Cloud Vision', 'Firebase', 'OCR', 'Text-to-Speech', 'Accessibility'],
    metrics: [
      { label: 'Target Users', value: 'Elderly & Visually Impaired' },
      { label: 'Device Support', value: 'Low-to-Mid Range Android' },
      { label: 'Year', value: '2025' }
    ],
    links: {
      repo: 'https://github.com/valentypo/iris_application',
      pitch_deck: 'https://pitch.com/v/iris-pitchdeck-6bpi4u',
      demo_video: 'https://drive.google.com/file/d/1wqCd9k1_z7zeduwQUfpjJzqOxzsBXKPb/view',
      prototype: 'https://www.figma.com/proto/AdBe2I15p1w9XObygvsebZ/I.R.I.S?node-id=0-1&t=mo4E3GJak2VP6FP0-1'
    },
    category: 'ai',
    date: '2025',
    caseStudy: {
      briefDescription: 'Android-first assistive-vision app for elderly and visually impaired users. Core value: real-time Object Detection (YOLOv11), OCR (Google Cloud Vision), and TTS (Google Cloud TTS) delivered via a Flutter client with Firebase Auth/Firestore/FCM. Includes safety rails (Emergency Button) and adherence tools (Voice Reminders). Backend service for object detection is provided in-repo (iris-backend, python app.py).',
      persona: 'Primary context: Tangerang/Tangerang Selatan, Android low-to-mid devices, mixed low-vision and elderly users. Usage flow: launch app → point camera at medication label or signage → OCR + TTS reads out Indonesian text → optional object scan for obstacles → reminder set for next dose → Emergency Button triggers a pre-set contact if needed. Impact: faster access to visual information, lower caregiver dependence.',
      problemDefinition: 'Visual information is inaccessible for low-vision users (labels, documents, public signs). Global apps underperform locally (language, connectivity, device constraints). Safety events require fast escalation without complex UI. Technical gap: robust, on-device-friendly object/text recognition for varied lighting and small objects.',
      solutions: 'Perception layer: YOLOv11 for objects; Vision OCR for text; tuned for real-world capture conditions. Narration layer: Google Cloud Text-to-Speech in Indonesian/English for instantaneous audio feedback. Client delivery: Flutter app (Android/iOS capable); Firebase Auth for login; Firestore for preferences/history; FCM for notifications. Ops path: Python microservice for detection (iris-backend), started via python app.py.',
      featuresScope: 'Text Detection (OCR) → speak out labels/documents. Object Recognition → describe nearby items/obstacles. Text-to-Speech → Indonesian/English voice output. Voice Reminders → meds/daily tasks. Emergency Button → call predefined contacts. Accessibility UI → high contrast, enlarge/bold text controls. Auth & Data → Firebase login; Firestore storage. Validated and documented in the GitHub README; feature set and user context detailed in the proposal.',
      developmentProcess: 'Methodology: Iterative Agile (module branches, weekly sprints, PR reviews). Data & Pre-proc: real-world capture; denoise/resize/augment for OCR/YOLO. Testing: unit (camera/OCR/TTS/emergency), integration (camera→OCR→TTS), UAT with elderly/low-vision users. Metrics: OCR CER/WER; detection precision/recall/mAP; device latency and resource use. Stack evidence (repo): Flutter/Dart primary, with Python/C++ components; languages breakdown visible on GitHub; setup includes enabling Vision/TTS APIs and starting iris-backend.'
    }
  },
  {
    id: 'cura-web3-health',
    hoverColors: { background: '#1da275', text: '#ffffff' },
    summary: 'Exploring Web3 for better healthcare.',
    title: 'Cura',
    description: 'An AI-powered, Web3-enabled health companion designed to make healthcare accessible, secure, and personalized. Built on Fetch.ai and the Internet Computer (ICP), Cura integrates intelligent symptom analysis, safe pharmaceutical management, doctor scheduling, and wellness tracking into a single platform. Leverages multi-agent technology with specialized agents for doctors, pharmacies, and wellness, supported by ICP canisters and Fetch.ai\'s uAgents framework for secure decentralized data storage and AI-driven insights.',
    image: '/project-images/cura/cura-product-mockup.jpeg',
    role: 'Full Stack Developer',
    industry: ['Web3', 'Healthcare'],
    tags: ['Python', 'React', 'Motoko', 'Fetch.ai', 'ICP Canisters', 'Web3', 'AI', 'Healthcare'],
    metrics: [
      { label: 'Architecture', value: 'Multi-Agent Web3' },
      { label: 'Focus', value: 'Healthcare Accessibility' },
      { label: 'Year', value: '2025' }
    ],
    links: {
      repo: 'https://github.com/Jaliem/monkeysicp',
      pitch_deck: 'https://www.canva.com/design/DAGw0ZQLx2M/AYmBFyvqojyDZB991JCx1Q/view?utm_content=DAGw0ZQLx2M&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h882408de20',
      demo_video: 'https://youtu.be/vHCXjr8FobY',
      buidl: 'https://dorahacks.io/buidl/31744'
    },
    category: 'fullstack',
    date: '2025',
    caseStudy: {
      briefDescription: 'AI-powered, Web3-enabled health companion that orchestrates multi-agent healthcare services (Symptoms, Doctor, Pharmacy, Wellness) on Fetch.ai with secure data and identity on Internet Computer (ICP). Frontend runs as a React app; backend surface comprises agent services (Coordinator/Health, Doctor, Pharmacy, Wellness) exposed on ports 8000–8003, enabling decentralized, privacy-preserving workflows.',
      persona: 'Late-night pediatric cough. User launches Cura → Intelligent Symptoms Analysis triages inputs → Doctor Scheduling books a teleconsult → Pharmaceutical Purchase runs interaction/dosage checks and places an order → care plan tracked in Wellness Tracking. Outcome: reduced time-to-care and lower admin friction.',
      problemDefinition: 'Access is slow (15–30 day waits), clinicians are scarce (1.6/1,000), trusted guidance at off-hours is limited, costs are high for mild conditions, data breaches are pervasive, and patients lack ownership/control of health data.',
      solutions: 'Multi-agent stack on Fetch.ai (Coordinator/Health, Doctor, Pharmacy, Wellness) + ICP canisters, Internet Identity, and Motoko smart contracts for secure, user-centric data. Feature rails: symptom analysis, doctor scheduling, safe medicine checks with interaction alerts, and wellness tracking. Architecture bridges React ↔ ICP ↔ Fetch.ai via standardized APIs.',
      featuresScope: 'Intelligent Symptoms Analysis (instant, tailored insights). Doctor Scheduling (find/book the right specialist). Pharmaceutical Purchase (drug-interaction & dosage checks, trusted pharmacies). Wellness Tracking (mood/fitness/sleep/habits). Initial MVP explicitly centers on these four capabilities.',
      developmentProcess: 'Plan→Build→Run, aligned to repo operationalization: Architecture & Agents: define ports/services and agent roles; enable secure inter-agent comms. Frontend Integration: connect React UI to agent gateway; handle ICP identity. Web3/Data Layer: deploy ICP canisters and configure Internet Identity; persist agent outputs. Environment & Launch: setup.sh → set .env (CANISTER_ID, BASE_URL, ASI1_API_KEY) → start.sh to boot frontend and four services. Hardening & Scale: resolve multi-agent orchestration, tri-ecosystem integration (ICP, Fetch.ai, React).'
    }
  },
  {
    id: 'terra-climate-ai',
    hoverColors: { background: '#121212', text: '#ffffff' },
    summary: 'Working at the intersection of AI and climate.',
    title: 'Terra',
    description: 'A platform for climate intelligence and urban planning.',
    image: '/project-images/terra/terra-product-mockup.jpeg',
    role: 'Frontend Developer',
    industry: ['Urban Planning', 'Climate Tech'],
    tags: ['React', 'Node.js', 'AI', 'Climate Tech'],
    metrics: [
      { label: 'Focus', value: 'Climate Intelligence' },
      { label: 'Year', value: '2025' }
    ],
    links: {
      live: 'https://terra.vercel.app/',
      repo: 'https://github.com/Jaliem/nasahackathon',
      pitch_deck: 'https://www.canva.com/design/DAG1gnGnv80/cNgWCqUwBAQcY5VHDongAQ/view?utm_content=DAG1gnGnv80&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hb81f12a52a'
    },
    category: 'fullstack',
    date: '2025',
    caseStudy: {
      briefDescription: 'Terra is an AI-powered urban intelligence platform that aggregates NASA POWER climate data, WAQI air-quality, and NASA GIBS/satellite layers into an interactive, decision-oriented console with predictive models and a conversational assistant (TerraBot). Frontend: Next.js + Tailwind + React-Leaflet; AI: Google Gemini; deployment: Vercel. Outcome: evidence-based, proactive city planning aligned to SDG 11.',
      persona: 'Planner stress-tests a redevelopment zone: clicks the map to pull real-time temperature, AQI, and precipitation-based flood risk; inspects 7-day forecasts; asks TerraBot "Is this area safe to build?" for a plain-English synthesis; compiles a stakeholder slide from the dashboard insights. Net effect: faster site due-diligence and risk-aware zoning recommendations.',
      problemDefinition: 'Environmental data is fragmented across agencies/formats; tools are either too technical for policymakers or too shallow for experts; planning is reactive (heat, air quality, flooding addressed after the fact). Cities need a unified, accessible system that ties open datasets to concrete land-use decisions.',
      solutions: 'Single pane of glass for urban climate intelligence: Data aggregation pipeline standardizes climate/air/satellite feeds. Interactive map layers for heat islands, pollution, and flood risk. Predictive AI for forward-looking risk and trend signals. TerraBot for conversational, context-aware recommendations.',
      featuresScope: 'Interactive map: click-to-inspect local metrics; severity overlays; water geometry. Real-time feeds: NASA POWER (temp/precip), WAQI (AQI + PM2.5/PM10/O₃/NO₂/SO₂/CO), flood-risk estimation. AI Climate Assistant (Gemini) with conversation history. Visualizations: 7-day forecasts, nearest-station awareness, 3D globe.',
      developmentProcess: 'Modern web stack and API surface: Stack: Next.js 15 (Turbopack), TypeScript, Tailwind 4, React-Leaflet; Gemini for AI; OSM/Nominatim/Overpass for geodata. Setup: clone terra, npm install, configure .env.local with WAQI and Gemini keys; npm run dev for local; npm run build && npm start for prod. API endpoints: /api/chat (context-aware Q&A), /api/predict/{temperature|air-quality|flood}; error-first handling for upstream failures.'
    }
  }
];
