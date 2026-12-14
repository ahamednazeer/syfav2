/* ==========================================================================
   SYFA — Kinetic Playground Interactive Studio Script
   Zero external dependencies · Reduced-motion safe · WCAG AA & Keyboard Ready
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ========================================================================
     Data: Representative Final-Year Project Builds
     ======================================================================== */
  const PROJECTS = {
    pulsegrid: {
      id: 'pulsegrid',
      title: 'PulseGrid Cloud Ops',
      category: 'IoT & Cloud',
      theme: 'ultramarine',
      overview:
        'A visual distributed-systems control plane where simulated microservices stream live latency, queue depth, and health pulses. When one node spikes, students can demonstrate automatic load rebalancing and circuit breaking live in front of their review panel.',
      whyItStandsOut:
        'Examiners immediately see real systems thinking instead of another static CRUD form — you can trigger a simulated traffic burst and watch the cluster recover live.',
      degrees: ['B.E. / B.Tech (CSE, IT)', 'MCA', 'BCA'],
      demoMoments: [
        'Inject a live traffic spike and trigger automatic failover',
        'Inspect live telemetry charts and request traces per service',
        'Toggle rate-limiting policies and observe queue stability'
      ],
      architecture: [
        { step: '01 · Telemetry Collector', desc: 'Lightweight event producers stream service heartbeats and latency metrics over WebSockets.' },
        { step: '02 · Routing & Health Engine', desc: 'Adaptive balancer scores active worker nodes and isolates degraded instances automatically.' },
        { step: '03 · Time-Series Store', desc: 'Indexed metric snapshots power instant replay and historical bottleneck comparison.' },
        { step: '04 · Live Operations Canvas', desc: 'Interactive web dashboard renders cluster topology, alerts, and incident timelines.' }
      ],
      stack: ['Node.js', 'Docker', 'Redis Streams', 'PostgreSQL', 'React', 'WebSockets'],
      reviews: [
        { stage: 'Zeroth Review', title: 'Problem Statement & Topology Sketch', desc: 'Approve fault-tolerance goals, service count, and measurable latency metrics.' },
        { stage: 'First Review', title: 'Core Worker Nodes & Live Heartbeats', desc: 'Demonstrate multi-container nodes reporting real-time metrics to the collector.' },
        { stage: 'Second Review', title: 'Auto-Failover & Alert Rules', desc: 'Simulate node failure live and verify automatic rerouting plus incident logs.' },
        { stage: 'Final Viva & Demo', title: 'Full Stress Test & Architecture Defense', desc: 'Run end-to-end load simulation, walkthrough code modules, and defend scaling trade-offs.' }
      ]
    },
    visionaid: {
      id: 'visionaid',
      title: 'VisionAid MedScan',
      category: 'AI & ML · Python',
      theme: 'mint',
      overview:
        'An assistive medical-imaging triage prototype trained on public benchmark datasets that pairs classification scores with Grad-CAM visual heatmaps — showing clinicians and examiners exactly which image region influenced every prediction.',
      whyItStandsOut:
        'Pairs deep learning accuracy with Explainable AI (XAI), addressing the #1 question AI viva panels always ask: "How do you know the model is looking at the right feature?"',
      degrees: ['B.E. / B.Tech (CSE, AI&DS, IT)', 'MCA', 'M.Sc. CS'],
      demoMoments: [
        'Upload sample scan and compare raw image with Grad-CAM overlay',
        'Inspect confidence breakdown and precision/recall evaluation charts',
        'Export structured triage summary report for review documentation'
      ],
      architecture: [
        { step: '01 · Preprocessing Pipeline', desc: 'Standardizes scan resolution, contrast normalization, and noise cleanup consistently.' },
        { step: '02 · Transfer-Learning Core', desc: 'Fine-tuned convolutional backbone trained with balanced augmentation and validation splits.' },
        { step: '03 · Grad-CAM Explainer', desc: 'Generates pixel-level attention overlays directly from final feature maps.' },
        { step: '04 · Clinical Review UI', desc: 'Clean FastAPI + web viewer for side-by-side comparison and confusion-matrix audit.' }
      ],
      stack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'Grad-CAM', 'Scikit-learn'],
      reviews: [
        { stage: 'Zeroth Review', title: 'Dataset Audit & Evaluation Rubric', desc: 'Present public dataset choice, class balance strategy, and F1/AUC targets.' },
        { stage: 'First Review', title: 'Baseline Model & Data Pipeline', desc: 'Show clean training curves, preprocessing notebook, and initial validation metrics.' },
        { stage: 'Second Review', title: 'Grad-CAM Overlay & FastAPI Service', desc: 'Demo live image upload returning predictions and visual heatmaps in seconds.' },
        { stage: 'Final Viva & Demo', title: 'Error Analysis & Ethics Defense', desc: 'Present confusion matrix, edge cases, and clinical-assist boundaries clearly.' }
      ]
    },
    sensedesk: {
      id: 'sensedesk',
      title: 'SenseDesk Campus IoT',
      category: 'IoT & Python',
      theme: 'marigold',
      overview:
        'A modular smart-campus monitoring platform connecting microcontroller nodes (or hardware-in-the-loop simulators) to track classroom temperature, air quality, and idle power draw — turning raw sensor streams into automated energy-saving alerts.',
      whyItStandsOut:
        'Works seamlessly with real ESP32 hardware OR a built-in realistic MQTT simulator, so a broken cable never ruins your live college review.',
      degrees: ['B.E. / B.Tech (CSE, ECE, IT)', 'Diploma (CS / ECE)', 'BCA'],
      demoMoments: [
        'Trigger a live sensor threshold breach and watch instant room alerts fire',
        'Switch between real ESP32 telemetry and built-in hardware simulator',
        'Review daily classroom energy-waste heatmap across campus blocks'
      ],
      architecture: [
        { step: '01 · Edge Sensor Nodes', desc: 'ESP32 firmware (or Python simulator) samples temperature, CO2, and occupancy cleanly.' },
        { step: '02 · MQTT Message Broker', desc: 'Low-overhead pub/sub telemetry ingestion with automatic reconnect and topic isolation.' },
        { step: '03 · Anomaly & Rule Worker', desc: 'Python backend evaluates room schedules against live power and air-quality thresholds.' },
        { step: '04 · Live Campus Console', desc: 'Interactive floor-wise dashboard with downloadable CSV energy summaries.' }
      ],
      stack: ['Python', 'MQTT', 'ESP32 / C++', 'Django', 'SQLite / Postgres', 'Charting UI'],
      reviews: [
        { stage: 'Zeroth Review', title: 'Hardware/Simulator Plan & Sensor Spec', desc: 'Lock down room parameters, MQTT topic schema, and safety thresholds.' },
        { stage: 'First Review', title: 'Live Telemetry Ingestion', desc: 'Verify continuous sensor payloads arriving reliably into the backend database.' },
        { stage: 'Second Review', title: 'Alert Engine & Room Dashboard', desc: 'Demo live threshold alerts and multi-room telemetry filtering.' },
        { stage: 'Final Viva & Demo', title: 'End-to-End Hardware & Failsafe Walkthrough', desc: 'Demonstrate live readings, power-saving insights, and protocol defense.' }
      ]
    },
    shieldtrace: {
      id: 'shieldtrace',
      title: 'ShieldTrace Threat Watch',
      category: 'Cybersecurity',
      theme: 'coral',
      overview:
        'A defensive security monitoring lab that ingests authentication logs and simulated network traffic to flag credential-stuffing bursts, port scans, and anomalous access times — complete with an interactive incident investigation timeline.',
      whyItStandsOut:
        'Built purely for defensive security clarity: you can run safe simulated attack scripts in a sandbox and watch your detector isolate the exact attacker pattern in real time.',
      degrees: ['B.E. / B.Tech (CSE, Cyber, IT)', 'MCA', 'BCA'],
      demoMoments: [
        'Launch a safe simulated brute-force script inside the local test harness',
        'Watch severity scoring escalate and auto-quarantine suspicious IP rules',
        'Trace the full timeline from first failed attempt to remediation log'
      ],
      architecture: [
        { step: '01 · Log & Packet Ingestor', desc: 'Parses structured auth events and sandboxed traffic streams into normalized records.' },
        { step: '02 · Rule + Anomaly Engine', desc: 'Combines deterministic sliding-window thresholds with lightweight outlier scoring.' },
        { step: '03 · Incident Case Store', desc: 'Correlates related alerts into clean investigation threads with audit trails.' },
        { step: '04 · Analyst Response Board', desc: 'Visual severity queue with one-click mock blocklist simulation and PDF export.' }
      ],
      stack: ['Python', 'FastAPI', 'Scikit-learn', 'PostgreSQL', 'Linux Logs', 'React'],
      reviews: [
        { stage: 'Zeroth Review', title: 'Threat Model & Safe Sandbox Scope', desc: 'Define attack scenarios to detect and ethical local testing boundaries.' },
        { stage: 'First Review', title: 'Log Parser & Normalizer', desc: 'Show live log ingestion turning messy text streams into structured security events.' },
        { stage: 'Second Review', title: 'Live Detection & Alert Scoring', desc: 'Run safe attack simulation and verify accurate detection with low false positives.' },
        { stage: 'Final Viva & Demo', title: 'SOC Walkthrough & False-Positive Analysis', desc: 'Demonstrate incident triage and explain precision vs. alert fatigue trade-offs.' }
      ]
    },
    learnloop: {
      id: 'learnloop',
      title: 'LearnLoop Study Hub',
      category: 'Full-Stack · MERN',
      theme: 'iris',
      overview:
        'A collaborative campus learning studio where student study groups co-edit revision notes, run timed practice quizzes, and review each other’s code snippets with live presence indicators and role-based moderation.',
      whyItStandsOut:
        'Every student and professor immediately relates to the problem, while under the hood it showcases real-time WebSocket sync, clean JWT auth, and thoughtful database modeling.',
      degrees: ['B.E. / B.Tech (CSE, IT)', 'MCA', 'BCA', 'Diploma'],
      demoMoments: [
        'Open two browser windows and watch live quiz scores and notes sync instantly',
        'Walk through role-based permissions for Student, Mentor, and Moderator',
        'Generate topic mastery progress graphs from completed practice sprints'
      ],
      architecture: [
        { step: '01 · Interactive React Client', desc: 'Modular component workspace with optimistic UI updates and clean mobile layout.' },
        { step: '02 · Express & Socket API', desc: 'REST endpoints paired with Socket.io rooms for instant collaborative updates.' },
        { step: '03 · MongoDB Schema Design', desc: 'Indexed collections for rooms, revision decks, quiz attempts, and peer comments.' },
        { step: '04 · Auth & Access Layer', desc: 'Salted password hashing, refresh-token flow, and route-level role guards.' }
      ],
      stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'JWT Auth'],
      reviews: [
        { stage: 'Zeroth Review', title: 'User Roles & Wireframe Flow', desc: 'Present student/mentor workflows, ER diagram, and real-time feature scope.' },
        { stage: 'First Review', title: 'Auth & Core Workspace CRUD', desc: 'Demonstrate secure signup/login, study room creation, and persistent notes.' },
        { stage: 'Second Review', title: 'Real-Time Quiz & Peer Code Review', desc: 'Show multi-user live synchronization across two connected sessions.' },
        { stage: 'Final Viva & Demo', title: 'Deployment & Code Walkthrough', desc: 'Present live deployed build, security practices, and schema indexing choices.' }
      ]
    },
    ledgerflow: {
      id: 'ledgerflow',
      title: 'LedgerFlow Core Engine',
      category: 'Java · Spring Boot',
      theme: 'jet',
      overview:
        'An enterprise-grade billing, inventory, and approval workflow backend crafted in clean Spring Boot. Features transactional stock locks, role-based access control, invoice generation, and an append-only audit log that guarantees financial integrity.',
      whyItStandsOut:
        'Built specifically to impress enterprise Java interview panels and rigorous academic reviewers who love layered architecture, ACID transactions, and clean unit tests.',
      degrees: ['B.E. / B.Tech (CSE, IT)', 'MCA', 'BCA'],
      demoMoments: [
        'Simulate concurrent orders on the last stock item and verify ACID rollback safety',
        'Inspect the immutable audit trail recording every invoice and status change',
        'Explore interactive OpenAPI / Swagger docs and automated JUnit test suite'
      ],
      architecture: [
        { step: '01 · Spring Security & RBAC', desc: 'Stateless JWT security protecting Admin, Cashier, and Auditor API endpoints.' },
        { step: '02 · Transactional Service Layer', desc: 'Atomic inventory reservations and invoice calculation with strict validation.' },
        { step: '03 · PostgreSQL & Audit Trail', desc: 'Normalized relational schema with foreign keys and tamper-evident event history.' },
        { step: '04 · Clean Operations Front-End', desc: 'Fast browser workspace for stock updates, invoice PDFs, and ledger filtering.' }
      ],
      stack: ['Java 17+', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'JUnit 5', 'Swagger'],
      reviews: [
        { stage: 'Zeroth Review', title: 'Normalized Schema & Use-Case Spec', desc: 'Present ER diagram, role matrix, and ACID transaction requirements.' },
        { stage: 'First Review', title: 'Spring Boot Core & Security Layer', desc: 'Demonstrate authenticated REST APIs, DTO validation, and database migrations.' },
        { stage: 'Second Review', title: 'Billing Engine & Audit Logging', desc: 'Demo live invoice creation, stock locking, and full audit history queries.' },
        { stage: 'Final Viva & Demo', title: 'JUnit Tests & Architecture Defense', desc: 'Run live test suite, Swagger walkthrough, and explain concurrency handling.' }
      ]
    }
  };

  /* ========================================================================
     Data: Color-Shifting Course Playground Tracks (WCAG AA Verified)
     ======================================================================== */
  const COURSES = {
    python: {
      id: 'python',
      name: 'Python & Django',
      tag: 'Backend & Automation Track',
      headline: 'Build fast backends and clean web apps with Python & Django.',
      outcome:
        'Go from core Python fluency to deploying database-backed web apps with authentication, REST APIs, and automated tests you can actually explain.',
      note: 'Ideal for beginners, final-year Python builders, and placement prep.',
      palette: {
        bg: '#2451FF',
        ink: '#FFFFFF',
        inkSoft: 'rgba(255, 255, 255, 0.9)',
        surface: 'rgba(255, 255, 255, 0.14)',
        surfaceActive: '#FFFFFF',
        surfaceActiveInk: '#111111',
        border: 'rgba(255, 255, 255, 0.28)',
        ctaBg: '#FFBA08',
        ctaInk: '#111111',
        pillBg: 'rgba(17, 17, 17, 0.28)',
        pillInk: '#FFFFFF'
      },
      sprints: [
        { step: 'Sprint 1', name: 'Python Craft', detail: 'Write clean modular scripts, data structures, OOP patterns, and CLI automation utilities.' },
        { step: 'Sprint 2', name: 'Django Core', detail: 'Model relational databases, build template views, admin workflows, and clean form validation.' },
        { step: 'Sprint 3', name: 'REST & Auth', detail: 'Ship Django REST APIs with token auth, role permissions, pagination, and API docs.' },
        { step: 'Sprint 4', name: 'Ship & Test', detail: 'Write pytest suites, containerize cleanly, and deploy your finished capstone live.' }
      ],
      svg: `
        <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="34" y="34" width="292" height="292" rx="44" fill="#111111"/>
          <rect x="64" y="72" width="132" height="92" rx="28" fill="#FFBA08"/>
          <circle cx="102" cy="118" r="14" fill="#111111"/>
          <rect x="164" y="196" width="132" height="92" rx="28" fill="#00C882"/>
          <circle cx="258" cy="242" r="14" fill="#111111"/>
          <path d="M196 118H246C262.569 118 276 131.431 276 148V196" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round"/>
          <path d="M164 242H114C97.4315 242 84 228.569 84 212V164" stroke="#FF4D5E" stroke-width="14" stroke-linecap="round"/>
          <circle cx="180" cy="180" r="24" fill="#2451FF" stroke="#FFFFFF" stroke-width="8"/>
        </svg>`
    },
    mern: {
      id: 'mern',
      name: 'MERN Full-Stack',
      tag: 'Interactive Web Engineering',
      headline: 'Craft responsive React apps wired to real Node & MongoDB APIs.',
      outcome:
        'Master modern JavaScript end to end — turning UI designs into full-stack web apps with live state, authentication, and clean cloud deployment.',
      note: 'Great for product-minded students aiming for full-stack internships.',
      palette: {
        bg: '#00C882',
        ink: '#111111',
        inkSoft: 'rgba(17, 17, 17, 0.86)',
        surface: 'rgba(17, 17, 17, 0.09)',
        surfaceActive: '#111111',
        surfaceActiveInk: '#FFFFFF',
        border: 'rgba(17, 17, 17, 0.2)',
        ctaBg: '#111111',
        ctaInk: '#FFFFFF',
        pillBg: 'rgba(255, 255, 255, 0.55)',
        pillInk: '#111111'
      },
      sprints: [
        { step: 'Sprint 1', name: 'Modern JS & UI', detail: 'Build accessible responsive layouts, async fetch flows, and rock-solid ES6+ fundamentals.' },
        { step: 'Sprint 2', name: 'React Studio', detail: 'Architect reusable components, custom hooks, routing, and smooth interactive states.' },
        { step: 'Sprint 3', name: 'Node & Mongo', detail: 'Design Express REST APIs, MongoDB schemas, JWT auth, and error-handling middleware.' },
        { step: 'Sprint 4', name: 'Live Launch', detail: 'Connect client + server, optimize performance, and deploy a portfolio-grade app.' }
      ],
      svg: `
        <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="30" y="38" width="300" height="284" rx="40" fill="#111111"/>
          <rect x="58" y="68" width="244" height="44" rx="22" fill="#FFFFFF"/>
          <circle cx="84" cy="90" r="9" fill="#FF4D5E"/>
          <circle cx="110" cy="90" r="9" fill="#FFBA08"/>
          <circle cx="136" cy="90" r="9" fill="#00C882"/>
          <rect x="58" y="132" width="112" height="162" rx="26" fill="#2451FF"/>
          <rect x="188" y="132" width="114" height="74" rx="24" fill="#FFBA08"/>
          <rect x="188" y="220" width="114" height="74" rx="24" fill="#00C882"/>
          <circle cx="114" cy="212" r="30" stroke="#FFFFFF" stroke-width="8"/>
          <path d="M222 169H268" stroke="#111111" stroke-width="10" stroke-linecap="round"/>
          <path d="M222 257H268" stroke="#111111" stroke-width="10" stroke-linecap="round"/>
        </svg>`
    },
    java: {
      id: 'java',
      name: 'Java Full-Stack',
      tag: 'Enterprise Systems Track',
      headline: 'Engineer reliable Spring Boot services & structured databases.',
      outcome:
        'Build deep confidence in Object-Oriented Java, Spring Boot REST services, SQL schema craft, and clean testing practices prized by product & IT teams.',
      note: 'Tailored for B.E./B.Tech & MCA students targeting Java developer roles.',
      palette: {
        bg: '#FFBA08',
        ink: '#111111',
        inkSoft: 'rgba(17, 17, 17, 0.86)',
        surface: 'rgba(17, 17, 17, 0.09)',
        surfaceActive: '#111111',
        surfaceActiveInk: '#FFFFFF',
        border: 'rgba(17, 17, 17, 0.2)',
        ctaBg: '#111111',
        ctaInk: '#FFFFFF',
        pillBg: 'rgba(255, 255, 255, 0.58)',
        pillInk: '#111111'
      },
      sprints: [
        { step: 'Sprint 1', name: 'Core Java & OOP', detail: 'Master Collections, Streams, Exception design, and clean multi-class modeling.' },
        { step: 'Sprint 2', name: 'SQL & JPA', detail: 'Design normalized PostgreSQL tables, entity relationships, and transaction boundaries.' },
        { step: 'Sprint 3', name: 'Spring Boot', detail: 'Build layered controllers, Spring Security JWT auth, and OpenAPI documentation.' },
        { step: 'Sprint 4', name: 'Full-Stack UI', detail: 'Pair your Spring backend with a crisp browser client and JUnit verification tests.' }
      ],
      svg: `
        <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="34" y="34" width="292" height="292" rx="44" fill="#111111"/>
          <rect x="74" y="232" width="212" height="52" rx="20" fill="#2451FF"/>
          <rect x="94" y="160" width="172" height="52" rx="20" fill="#FFFFFF"/>
          <rect x="114" y="88" width="132" height="52" rx="20" fill="#00C882"/>
          <circle cx="242" cy="114" r="14" fill="#111111"/>
          <circle cx="132" cy="186" r="12" fill="#FF4D5E"/>
          <circle cx="180" cy="258" r="12" fill="#FFBA08"/>
        </svg>`
    },
    ai: {
      id: 'ai',
      name: 'AI & Data Science',
      tag: 'Applied Intelligence Track',
      headline: 'Train, evaluate, and serve real ML & computer vision models.',
      outcome:
        'Move past passive notebook copying — clean messy datasets, understand model trade-offs, build explainable predictions, and wrap your model in a live web demo.',
      note: 'Designed for AI&DS, CSE, and curious builders creating ML capstones.',
      palette: {
        bg: '#7C4DFF',
        ink: '#FFFFFF',
        inkSoft: 'rgba(255, 255, 255, 0.9)',
        surface: 'rgba(255, 255, 255, 0.14)',
        surfaceActive: '#FFFFFF',
        surfaceActiveInk: '#111111',
        border: 'rgba(255, 255, 255, 0.28)',
        ctaBg: '#00C882',
        ctaInk: '#111111',
        pillBg: 'rgba(17, 17, 17, 0.28)',
        pillInk: '#FFFFFF'
      },
      sprints: [
        { step: 'Sprint 1', name: 'Data Craft', detail: 'Explore real datasets with NumPy, Pandas, visual diagnostics, and leakage-free splits.' },
        { step: 'Sprint 2', name: 'Classical ML', detail: 'Train regression, tree ensembles, and classification pipelines with honest metrics.' },
        { step: 'Sprint 3', name: 'Deep & Vision', detail: 'Fine-tune PyTorch neural models for images or NLP with explainable overlays.' },
        { step: 'Sprint 4', name: 'Serve Live', detail: 'Expose your trained model via FastAPI and build an interactive demo interface.' }
      ],
      svg: `
        <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="34" y="34" width="292" height="292" rx="44" fill="#111111"/>
          <line x1="100" y1="112" x2="180" y2="180" stroke="#FFFFFF" stroke-width="5" stroke-opacity="0.45"/>
          <line x1="100" y1="248" x2="180" y2="180" stroke="#FFFFFF" stroke-width="5" stroke-opacity="0.45"/>
          <line x1="260" y1="112" x2="180" y2="180" stroke="#FFFFFF" stroke-width="5" stroke-opacity="0.45"/>
          <line x1="260" y1="248" x2="180" y2="180" stroke="#FFFFFF" stroke-width="5" stroke-opacity="0.45"/>
          <line x1="100" y1="112" x2="260" y2="112" stroke="#00C882" stroke-width="5"/>
          <line x1="100" y1="248" x2="260" y2="248" stroke="#FFBA08" stroke-width="5"/>
          <circle cx="100" cy="112" r="24" fill="#00C882"/>
          <circle cx="260" cy="112" r="24" fill="#FFBA08"/>
          <circle cx="100" cy="248" r="24" fill="#FF4D5E"/>
          <circle cx="260" cy="248" r="24" fill="#2451FF"/>
          <circle cx="180" cy="180" r="38" fill="#FFFFFF"/>
          <circle cx="180" cy="180" r="16" fill="#7C4DFF"/>
        </svg>`
    },
    cyber: {
      id: 'cyber',
      name: 'Cybersecurity & Cloud',
      tag: 'Defense & DevOps Track',
      headline: 'Harden Linux servers, inspect packets, and automate cloud deploys.',
      outcome:
        'Gain hands-on fluency in networking fundamentals, OWASP web defense, Docker containers, and CI/CD pipelines inside safe lab sandboxes.',
      note: 'Built for students who love systems, networking, security, and DevOps.',
      palette: {
        bg: '#D92638', /* Deep Punch Coral: 4.91:1 WCAG AA with #FFFFFF */
        ink: '#FFFFFF',
        inkSoft: 'rgba(255, 255, 255, 0.92)',
        surface: 'rgba(255, 255, 255, 0.14)',
        surfaceActive: '#FFFFFF',
        surfaceActiveInk: '#111111',
        border: 'rgba(255, 255, 255, 0.3)',
        ctaBg: '#FFBA08',
        ctaInk: '#111111',
        pillBg: 'rgba(17, 17, 17, 0.3)',
        pillInk: '#FFFFFF'
      },
      sprints: [
        { step: 'Sprint 1', name: 'Linux & Nets', detail: 'Master shell scripting, TCP/IP packet tracing, SSH hardening, and firewall rules.' },
        { step: 'Sprint 2', name: 'Web Defense', detail: 'Audit OWASP Top 10 flaws in local labs and patch injection, auth, and CSRF bugs.' },
        { step: 'Sprint 3', name: 'Docker & CI', detail: 'Package multi-container apps cleanly and automate builds with GitHub Actions.' },
        { step: 'Sprint 4', name: 'Cloud Monitor', detail: 'Deploy hardened services with logging, health checks, and incident playbooks.' }
      ],
      svg: `
        <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="34" y="34" width="292" height="292" rx="44" fill="#111111"/>
          <circle cx="180" cy="180" r="96" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="12 10" stroke-opacity="0.45"/>
          <path d="M180 78L252 108V174C252 224 221 258 180 276C139 258 108 224 108 174V108L180 78Z" fill="#00C882"/>
          <rect x="148" y="164" width="64" height="50" rx="14" fill="#111111"/>
          <path d="M162 164V146C162 136.059 170.059 128 180 128C189.941 128 198 136.059 198 146V164" stroke="#111111" stroke-width="10" stroke-linecap="round"/>
          <circle cx="180" cy="189" r="8" fill="#FFBA08"/>
        </svg>`
    }
  };

  /* ========================================================================
     1. Live Interactive Kinetic Technology Canvas Playground
     ======================================================================== */
  function initKineticCanvas() {
    const canvas = document.getElementById('playground-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const statusEl = document.getElementById('stage-status');
    const dotEl = document.getElementById('stage-dot');
    const modeButtons = Array.from(document.querySelectorAll('[data-stage-mode]'));
    const shuffleBtn = document.getElementById('stage-shuffle');

    const MODES = {
      mix: {
        label: 'Studio Mix — Live interactive software modules',
        dot: '#00C882',
        palette: ['#2451FF', '#00C882', '#FFBA08', '#FF4D5E', '#7C4DFF', '#111111'],
        tags: ['UI', 'API', 'AI', 'DB', 'IOT', 'GIT', 'AUTH', 'SYNC', 'ML', 'WEB', 'APP', 'CLOUD']
      },
      ai: {
        label: 'AI Mode — Neural nodes, tensors & vision kernels',
        dot: '#7C4DFF',
        palette: ['#7C4DFF', '#00C882', '#2451FF', '#FFBA08', '#111111', '#7C4DFF'],
        tags: ['LLM', 'CNN', 'DATA', 'GPU', 'VEC', 'XAI', 'NLP', 'EVAL', 'FIT', 'GRAD', 'NET', 'PY']
      },
      web: {
        label: 'Web Mode — Components, state & real-time APIs',
        dot: '#2451FF',
        palette: ['#2451FF', '#FFBA08', '#00C882', '#111111', '#2451FF', '#FF4D5E'],
        tags: ['DOM', 'CSS', 'JSX', 'REST', 'SQL', 'AUTH', 'WS', 'HOOK', 'CDN', 'SSR', 'JSON', 'DEV']
      },
      cyber: {
        label: 'Cyber Mode — Firewalls, packets & zero-trust nodes',
        dot: '#D92638',
        palette: ['#D92638', '#111111', '#00C882', '#FFBA08', '#2451FF', '#D92638'],
        tags: ['TLS', 'SSH', 'SOC', 'KEY', 'JWT', 'PKT', 'LOG', 'IDS', 'VPN', 'SEC', 'ACL', 'OPS']
      }
    };

    const SHAPES = ['cube', 'sphere', 'prism', 'ring', 'capsule', 'cube'];
    let currentMode = 'mix';
    let width = 800;
    let height = 440;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    let ripples = [];
    let pointer = { x: -999, y: -999, active: false };
    let rafId = null;

    function createNodes() {
      const cfg = MODES[currentMode];
      const count = width < 600 ? 9 : 12;
      const padX = Math.max(54, width * 0.1);
      const padYTop = 86;
      const padYBottom = 96;
      const usableW = Math.max(180, width - padX * 2);
      const usableH = Math.max(140, height - padYTop - padYBottom);

      nodes = Array.from({ length: count }, (_, idx) => {
        const cols = width < 600 ? 3 : 4;
        const rows = Math.ceil(count / cols);
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const baseX = padX + ((col + 0.5) / cols) * usableW + (Math.sin(idx * 2.1) * 26);
        const baseY = padYTop + ((row + 0.5) / rows) * usableH + (Math.cos(idx * 1.7) * 18);
        return {
          x: baseX,
          y: baseY,
          homeX: baseX,
          homeY: baseY,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          radius: width < 600 ? 22 + (idx % 3) * 5 : 26 + (idx % 3) * 7,
          shape: SHAPES[idx % SHAPES.length],
          color: cfg.palette[idx % cfg.palette.length],
          tag: cfg.tags[idx % cfg.tags.length],
          angle: (idx * 0.45) % (Math.PI * 2),
          spin: (idx % 2 === 0 ? 1 : -1) * (0.004 + (idx % 4) * 0.0018)
        };
      });
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
      renderFrame(false);
    }

    function applyMode(modeKey) {
      if (!MODES[modeKey]) return;
      currentMode = modeKey;
      const cfg = MODES[modeKey];
      if (statusEl) statusEl.textContent = cfg.label;
      if (dotEl) dotEl.style.backgroundColor = cfg.dot;

      modeButtons.forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.dataset.stageMode === modeKey ? 'true' : 'false');
      });

      nodes.forEach((n, idx) => {
        n.color = cfg.palette[idx % cfg.palette.length];
        n.tag = cfg.tags[idx % cfg.tags.length];
        if (!prefersReducedMotion.matches) {
          n.vx += (Math.random() - 0.5) * 5.2;
          n.vy += (Math.random() - 0.5) * 5.2;
        }
      });

      if (prefersReducedMotion.matches) {
        renderFrame(false);
      } else {
        ripples.push({ x: width / 2, y: height / 2, r: 20, maxR: Math.max(width, height) * 0.45, alpha: 0.45, color: cfg.dot });
      }
    }

    function shufflePhysics() {
      const padX = Math.max(54, width * 0.1);
      const padYTop = 88;
      const padYBottom = 98;
      nodes.forEach((n) => {
        n.homeX = padX + Math.random() * Math.max(120, width - padX * 2);
        n.homeY = padYTop + Math.random() * Math.max(120, height - padYTop - padYBottom);
        if (prefersReducedMotion.matches) {
          n.x = n.homeX;
          n.y = n.homeY;
        } else {
          n.vx += (Math.random() - 0.5) * 14;
          n.vy += (Math.random() - 0.5) * 14;
        }
      });
      if (prefersReducedMotion.matches) {
        renderFrame(false);
      } else {
        ripples.push({ x: width / 2, y: height / 2, r: 16, maxR: Math.max(width, height) * 0.55, alpha: 0.5, color: '#2451FF' });
      }
    }

    function drawDotGrid() {
      ctx.fillStyle = '#F6F5F0';
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(17, 17, 17, 0.08)';
      const step = 30;
      for (let x = 20; x < width; x += step) {
        for (let y = 20; y < height; y += step) {
          ctx.beginPath();
          ctx.arc(x, y, 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function drawRoundedRect(x, y, w, h, r) {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.arcTo(x + w, y, x + w, y + h, radius);
      ctx.arcTo(x + w, y + h, x, y + h, radius);
      ctx.arcTo(x, y + h, x, y, radius);
      ctx.arcTo(x, y, x + w, y, radius);
      ctx.closePath();
    }

    function getInkForColor(hex) {
      if (hex === '#00C882' || hex === '#FFBA08' || hex === '#FF4D5E') {
        return '#111111';
      }
      return '#FFFFFF';
    }

    function drawNode(node) {
      ctx.save();
      ctx.translate(node.x, node.y);

      // Soft studio drop shadow
      ctx.shadowColor = 'rgba(17, 17, 17, 0.14)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 8;

      const r = node.radius;
      ctx.fillStyle = node.color;
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2;

      if (node.shape === 'cube') {
        ctx.save();
        ctx.rotate(Math.sin(node.angle) * 0.25);
        drawRoundedRect(-r, -r, r * 2, r * 2, r * 0.42);
        ctx.fill();
        ctx.restore();
      } else if (node.shape === 'sphere') {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
      } else if (node.shape === 'capsule') {
        ctx.save();
        ctx.rotate(Math.cos(node.angle) * 0.2);
        drawRoundedRect(-r * 1.28, -r * 0.78, r * 2.56, r * 1.56, r * 0.78);
        ctx.fill();
        ctx.restore();
      } else if (node.shape === 'ring') {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = '#F6F5F0';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Rounded diamond / prism
        ctx.save();
        ctx.rotate(Math.PI / 4 + Math.sin(node.angle) * 0.18);
        drawRoundedRect(-r * 0.85, -r * 0.85, r * 1.7, r * 1.7, r * 0.32);
        ctx.fill();
        ctx.restore();
      }

      // Crisp micro-label inside solid totems (skip tiny ring hole)
      if (node.shape !== 'ring') {
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = getInkForColor(node.color);
        ctx.font = '700 11px "DM Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.tag, 0, 0.5);
      }

      ctx.restore();
    }

    function stepPhysics(time) {
      const padX = 40;
      const padTop = 76;
      const padBottom = 86;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const driftX = Math.sin(time * 0.001 + i * 1.3) * 14;
        const driftY = Math.cos(time * 0.0012 + i * 0.9) * 12;

        // Gentle spring back to home constellation
        const fx = (n.homeX + driftX - n.x) * 0.018;
        const fy = (n.homeY + driftY - n.y) * 0.018;
        n.vx = (n.vx + fx) * 0.9;
        n.vy = (n.vy + fy) * 0.9;

        // Pointer elastic repulsion
        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 155) {
            const push = (1 - dist / 155) * 2.1;
            n.vx += (dx / dist) * push;
            n.vy += (dy / dist) * push;
          }
        }

        // Gentle node-to-node separation so totems stay crisp & legible
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = m.x - n.x;
          const dy = m.y - n.y;
          const dist = Math.hypot(dx, dy);
          const minDist = n.radius + m.radius + 18;
          if (dist > 0.1 && dist < minDist) {
            const overlap = (minDist - dist) * 0.04;
            const nx = dx / dist;
            const ny = dy / dist;
            n.vx -= nx * overlap;
            n.vy -= ny * overlap;
            m.vx += nx * overlap;
            m.vy += ny * overlap;
          }
        }

        n.x += n.vx;
        n.y += n.vy;
        n.angle += n.spin;

        // Soft stage bounds
        if (n.x < padX) { n.x = padX; n.vx *= -0.6; }
        if (n.x > width - padX) { n.x = width - padX; n.vx *= -0.6; }
        if (n.y < padTop) { n.y = padTop; n.vy *= -0.6; }
        if (n.y > height - padBottom) { n.y = height - padBottom; n.vy *= -0.6; }
      }

      // Update ripples
      ripples = ripples.filter((rp) => {
        rp.r += 7.5;
        rp.alpha *= 0.93;
        return rp.alpha > 0.02 && rp.r < rp.maxR;
      });
    }

    function renderFrame(animate = true, time = 0) {
      if (animate) {
        stepPhysics(time);
      }
      drawDotGrid();

      // Elastic spring connection threads
      const linkDist = width < 600 ? 190 : 250;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.38;
            ctx.strokeStyle = `rgba(17, 17, 17, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Click ripple rings
      ripples.forEach((rp) => {
        ctx.save();
        ctx.strokeStyle = rp.color;
        ctx.globalAlpha = rp.alpha;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Draw kinetic totems
      nodes.forEach(drawNode);
    }

    function loop(time) {
      renderFrame(true, time);
      rafId = window.requestAnimationFrame(loop);
    }

    function startOrStopAnimation() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (prefersReducedMotion.matches) {
        renderFrame(false);
      } else {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    // Pointer interactions
    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });

    canvas.addEventListener('pointerleave', () => {
      pointer.active = false;
    });

    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      if (prefersReducedMotion.matches) return;

      const cfg = MODES[currentMode];
      ripples.push({ x: px, y: py, r: 12, maxR: 260, alpha: 0.65, color: cfg.dot });

      nodes.forEach((n) => {
        const dx = n.x - px;
        const dy = n.y - py;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 280) {
          const impulse = (1 - dist / 280) * 14;
          n.vx += (dx / dist) * impulse;
          n.vy += (dy / dist) * impulse;
        }
      });
    });

    modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyMode(btn.dataset.stageMode));
    });

    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', shufflePhysics);
    }

    window.addEventListener('resize', resize);
    if (typeof prefersReducedMotion.addEventListener === 'function') {
      prefersReducedMotion.addEventListener('change', startOrStopAnimation);
    }

    resize();
    startOrStopAnimation();
  }

  /* ========================================================================
     2. Enquiry Pre-fill Helper (Used by Modal, Courses & Internships)
     ======================================================================== */
  let prefillEnquiry = function () {};

  /* ========================================================================
     3. Collectible Project Posters Filter & Visual Storyboard Modal
     ======================================================================== */
  function initProjectsAndModal() {
    const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
    const posters = Array.from(document.querySelectorAll('[data-project-id]'));
    const emptyState = document.getElementById('poster-empty');

    const modal = document.getElementById('project-modal');
    const modalHeader = document.getElementById('modal-header');
    const modalCat = document.getElementById('modal-cat');
    const modalTitle = document.getElementById('modal-title');
    const modalClose = document.getElementById('modal-close');
    const modalTabs = Array.from(document.querySelectorAll('[data-modal-tab]'));
    const panelOverview = document.getElementById('mpanel-overview');
    const panelHood = document.getElementById('mpanel-hood');
    const panelReviews = document.getElementById('mpanel-reviews');
    const modalBuildCta = document.getElementById('modal-build-cta');

    let activeProject = null;
    let lastTriggerEl = null;

    // Filter Posters
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));

        let visibleCount = 0;
        posters.forEach((poster) => {
          const cats = (poster.dataset.categories || '').split(' ');
          const match = filter === 'all' || cats.includes(filter);
          poster.hidden = !match;
          if (match) visibleCount++;
        });

        if (emptyState) {
          emptyState.hidden = visibleCount > 0;
        }
      });
    });

    function switchModalTab(tabKey) {
      modalTabs.forEach((tab) => {
        const isCurrent = tab.dataset.modalTab === tabKey;
        tab.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });
      if (panelOverview) panelOverview.hidden = tabKey !== 'overview';
      if (panelHood) panelHood.hidden = tabKey !== 'hood';
      if (panelReviews) panelReviews.hidden = tabKey !== 'reviews';
    }

    function renderProjectModal(project) {
      activeProject = project;
      if (modalHeader) {
        modalHeader.className = `modal-header modal-header--${project.theme}`;
      }
      if (modalCat) modalCat.textContent = project.category;
      if (modalTitle) modalTitle.textContent = project.title;

      // Tab 1: Visual Overview
      if (panelOverview) {
        panelOverview.innerHTML = '';
        const lead = document.createElement('p');
        lead.className = 'modal-lead';
        lead.textContent = project.overview;

        const grid = document.createElement('div');
        grid.className = 'modal-meta-grid';

        const box1 = document.createElement('div');
        box1.className = 'modal-info-box';
        const h1 = document.createElement('h4');
        h1.textContent = 'Why it stands out in viva';
        const p1 = document.createElement('p');
        p1.textContent = project.whyItStandsOut;
        box1.append(h1, p1);

        const box2 = document.createElement('div');
        box2.className = 'modal-info-box';
        const h2 = document.createElement('h4');
        h2.textContent = 'Ideal degrees & branches';
        const degList = document.createElement('ul');
        degList.className = 'pill-list';
        project.degrees.forEach((d) => {
          const li = document.createElement('li');
          li.textContent = d;
          degList.appendChild(li);
        });
        box2.append(h2, degList);
        grid.append(box1, box2);

        const demoBox = document.createElement('div');
        demoBox.className = 'modal-info-box';
        const h3 = document.createElement('h4');
        h3.textContent = 'Live demo highlights you’ll present';
        const ul = document.createElement('ul');
        ul.style.margin = '0.5rem 0 0';
        ul.style.paddingLeft = '1.2rem';
        project.demoMoments.forEach((m) => {
          const li = document.createElement('li');
          li.style.marginBottom = '0.35rem';
          li.textContent = m;
          ul.appendChild(li);
        });
        demoBox.append(h3, ul);

        panelOverview.append(lead, grid, demoBox);
      }

      // Tab 2: Under the Hood
      if (panelHood) {
        panelHood.innerHTML = '';
        const archFlow = document.createElement('div');
        archFlow.className = 'arch-flow';
        project.architecture.forEach((item) => {
          const card = document.createElement('div');
          card.className = 'arch-step';
          const num = document.createElement('span');
          num.className = 'arch-step-num';
          num.textContent = item.step;
          const desc = document.createElement('p');
          desc.textContent = item.desc;
          card.append(num, desc);
          archFlow.appendChild(card);
        });

        const stackBox = document.createElement('div');
        stackBox.className = 'modal-info-box';
        const sh = document.createElement('h4');
        sh.textContent = 'Core tech stack';
        const sl = document.createElement('ul');
        sl.className = 'pill-list';
        project.stack.forEach((tech) => {
          const li = document.createElement('li');
          li.textContent = tech;
          sl.appendChild(li);
        });
        stackBox.append(sh, sl);

        panelHood.append(archFlow, stackBox);
      }

      // Tab 3: College Review Ready (4 Milestones)
      if (panelReviews) {
        panelReviews.innerHTML = '';
        const list = document.createElement('ol');
        list.className = 'review-list';
        project.reviews.forEach((rev) => {
          const li = document.createElement('li');
          li.className = 'review-card';
          const st = document.createElement('div');
          st.className = 'review-stage';
          st.textContent = rev.stage;
          const rh = document.createElement('h4');
          rh.textContent = rev.title;
          const rp = document.createElement('p');
          rp.textContent = rev.desc;
          li.append(st, rh, rp);
          list.appendChild(li);
        });
        panelReviews.appendChild(list);
      }

      switchModalTab('overview');
    }

    function openModal(projectId, triggerEl) {
      const project = PROJECTS[projectId];
      if (!project || !modal) return;
      lastTriggerEl = triggerEl || document.activeElement;
      renderProjectModal(project);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-modal-open');
      if (modalClose) modalClose.focus();
    }

    function closeModal(restoreFocus = true) {
      if (!modal || !modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-modal-open');
      if (restoreFocus && lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    }

    posters.forEach((poster) => {
      poster.addEventListener('click', () => {
        openModal(poster.dataset.projectId, poster);
      });
    });

    modalTabs.forEach((tab) => {
      tab.addEventListener('click', () => switchModalTab(tab.dataset.modalTab));
    });

    if (modalClose) {
      modalClose.addEventListener('click', () => closeModal(true));
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(true);
      });

      // Focus trap & Escape handler
      modal.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeModal(true);
          return;
        }
        if (e.key === 'Tab') {
          const focusables = Array.from(
            modal.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
          ).filter((el) => el.offsetParent !== null);
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    }

    if (modalBuildCta) {
      modalBuildCta.addEventListener('click', () => {
        if (!activeProject) return;
        const projTitle = activeProject.title;
        closeModal(false);
        prefillEnquiry(
          'Final-Year Project',
          `Project Build: ${projTitle}`,
          `I would like to build "${projTitle}" (or a customized version) for my final-year project.`
        );
      });
    }
  }

  /* ========================================================================
     4. Color-Shifting Interactive Course Playground (Dropbox Brand Tribute)
     ======================================================================== */
  function initCoursePlayground() {
    const playground = document.getElementById('course-playground');
    if (!playground) return;

    const tabs = Array.from(playground.querySelectorAll('[data-course]'));
    const panel = document.getElementById('course-panel');
    const tagEl = document.getElementById('course-tag');
    const headlineEl = document.getElementById('course-headline');
    const outcomeEl = document.getElementById('course-outcome');
    const noteEl = document.getElementById('course-note');
    const sprintStrip = document.getElementById('sprint-strip');
    const sprintDetail = document.getElementById('sprint-detail');
    const artStage = document.getElementById('course-art-stage');
    const enquireBtn = document.getElementById('course-enquire-btn');

    let activeCourse = COURSES.python;

    function selectSprint(course, idx) {
      if (!sprintStrip || !sprintDetail) return;
      const buttons = Array.from(sprintStrip.querySelectorAll('.sprint-btn'));
      buttons.forEach((btn, i) => {
        btn.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
      });
      const sp = course.sprints[idx] || course.sprints[0];
      sprintDetail.textContent = `${sp.step} (${sp.name}): ${sp.detail}`;
    }

    function renderCourse(courseKey) {
      const course = COURSES[courseKey];
      if (!course) return;
      activeCourse = course;

      // Smoothly shift the entire showcase canvas tokens
      const p = course.palette;
      playground.style.setProperty('--course-bg', p.bg);
      playground.style.setProperty('--course-ink', p.ink);
      playground.style.setProperty('--course-ink-soft', p.inkSoft);
      playground.style.setProperty('--course-surface', p.surface);
      playground.style.setProperty('--course-surface-active', p.surfaceActive);
      playground.style.setProperty('--course-surface-active-ink', p.surfaceActiveInk);
      playground.style.setProperty('--course-border', p.border);
      playground.style.setProperty('--course-cta-bg', p.ctaBg);
      playground.style.setProperty('--course-cta-ink', p.ctaInk);
      playground.style.setProperty('--course-pill-bg', p.pillBg);
      playground.style.setProperty('--course-pill-ink', p.pillInk);

      tabs.forEach((tab) => {
        const selected = tab.dataset.course === courseKey;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        if (selected && panel) {
          panel.setAttribute('aria-labelledby', tab.id);
        }
      });

      if (tagEl) tagEl.textContent = course.tag;
      if (headlineEl) headlineEl.textContent = course.headline;
      if (outcomeEl) outcomeEl.textContent = course.outcome;
      if (noteEl) noteEl.textContent = course.note;
      if (artStage) artStage.innerHTML = course.svg;

      if (sprintStrip) {
        sprintStrip.innerHTML = '';
        course.sprints.forEach((sp, i) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'sprint-btn';
          btn.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');

          const sStep = document.createElement('span');
          sStep.className = 'sprint-step';
          sStep.textContent = sp.step;

          const sName = document.createElement('span');
          sName.className = 'sprint-name';
          sName.textContent = sp.name;

          btn.append(sStep, sName);
          btn.addEventListener('click', () => selectSprint(course, i));
          sprintStrip.appendChild(btn);
        });
        selectSprint(course, 0);
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => renderCourse(tab.dataset.course));
    });

    if (enquireBtn) {
      enquireBtn.addEventListener('click', () => {
        prefillEnquiry(
          'Practical Technical Course',
          `Course Track: ${activeCourse.name}`,
          `Please share upcoming batch schedules and syllabus details for the ${activeCourse.name} track.`
        );
      });
    }

    renderCourse('python');
  }

  /* ========================================================================
     5. Mobile Pop-Modernist Full-Screen Drawer
     ======================================================================== */
  function initMobileMenu() {
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    if (!openBtn || !closeBtn || !drawer) return;

    const links = Array.from(drawer.querySelectorAll('a'));

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-menu-open');
      closeBtn.focus();
    }

    function closeDrawer(restoreFocus = true) {
      if (!drawer.classList.contains('is-open')) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-menu-open');
      if (restoreFocus) openBtn.focus();
    }

    openBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', () => closeDrawer(true));

    links.forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });

    drawer.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer(true);
      }
    });
  }

  /* ========================================================================
     6. Joyful Student Enquiry Studio (Pre-fill + Inline Validation)
     ======================================================================== */
  function initEnquiryStudio() {
    const form = document.getElementById('enquiry-form');
    const successBox = document.getElementById('enquiry-success');
    const summaryEl = document.getElementById('enquiry-summary');
    const resetBtn = document.getElementById('enquiry-reset');
    const topicBanner = document.getElementById('topic-banner');
    const topicBannerText = document.getElementById('topic-banner-text');
    const topicBannerClear = document.getElementById('topic-banner-clear');

    const nameInput = document.getElementById('student-name');
    const emailInput = document.getElementById('student-email');
    const phoneInput = document.getElementById('student-phone');
    const degreeInput = document.getElementById('student-degree');
    const trackSelect = document.getElementById('student-track');
    const msgInput = document.getElementById('student-message');

    let selectedTopicLabel = '';

    function setError(input, errId, message) {
      const errEl = document.getElementById(errId);
      if (errEl) errEl.textContent = message;
      if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }

    function clearErrors() {
      setError(nameInput, 'err-name', '');
      setError(emailInput, 'err-email', '');
      setError(phoneInput, 'err-phone', '');
      setError(degreeInput, 'err-degree', '');
      setError(trackSelect, 'err-track', '');
      setError(msgInput, 'err-message', '');
    }

    prefillEnquiry = function (trackValue, topicLabel, defaultMessage) {
      // Ensure form is visible if previously submitted
      if (form && successBox) {
        form.hidden = false;
        successBox.hidden = true;
      }

      selectedTopicLabel = topicLabel || '';
      if (topicBanner && topicBannerText) {
        if (selectedTopicLabel) {
          topicBannerText.textContent = `Selected: ${selectedTopicLabel}`;
          topicBanner.hidden = false;
        } else {
          topicBanner.hidden = true;
        }
      }

      if (trackSelect && trackValue) {
        trackSelect.value = trackValue;
      }
      if (msgInput && defaultMessage) {
        msgInput.value = defaultMessage;
      }

      const section = document.getElementById('enquire');
      if (section) {
        section.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
      }
      setTimeout(() => {
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 360);
    };

    if (topicBannerClear) {
      topicBannerClear.addEventListener('click', () => {
        selectedTopicLabel = '';
        if (topicBanner) topicBanner.hidden = true;
        if (msgInput) msgInput.value = '';
      });
    }

    // Wire Internship / IPT / Workshop pre-fill buttons
    document.querySelectorAll('[data-prefill-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const track = btn.dataset.prefillTrack || 'Technical Internship';
        const topic = btn.dataset.prefillTopic || '';
        prefillEnquiry(
          track,
          topic,
          `I’m interested in ${topic}. Please share available schedules and next steps.`
        );
      });
    });

    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors();

      const nameVal = (nameInput?.value || '').trim();
      const emailVal = (emailInput?.value || '').trim();
      const phoneVal = (phoneInput?.value || '').trim();
      const degreeVal = (degreeInput?.value || '').trim();
      const trackVal = (trackSelect?.value || '').trim();
      const msgVal = (msgInput?.value || '').trim();

      let firstInvalid = null;

      if (nameVal.length < 2) {
        setError(nameInput, 'err-name', 'Please enter your name.');
        firstInvalid = firstInvalid || nameInput;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setError(emailInput, 'err-email', 'Please enter a valid email address.');
        firstInvalid = firstInvalid || emailInput;
      }
      const digits = phoneVal.replace(/\D/g, '');
      if (digits.length < 10) {
        setError(phoneInput, 'err-phone', 'Please enter a 10-digit phone or WhatsApp number.');
        firstInvalid = firstInvalid || phoneInput;
      }
      if (degreeVal.length < 2) {
        setError(degreeInput, 'err-degree', 'Please share your degree and branch (e.g. B.E. CSE).');
        firstInvalid = firstInvalid || degreeInput;
      }
      if (!trackVal) {
        setError(trackSelect, 'err-track', 'Please choose a track.');
        firstInvalid = firstInvalid || trackSelect;
      }
      if (msgVal.length < 8) {
        setError(msgInput, 'err-message', 'Add a quick line about your goal, idea, or deadline.');
        firstInvalid = firstInvalid || msgInput;
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      // Render honest local prototype preview summary safely via DOM nodes
      if (summaryEl) {
        summaryEl.innerHTML = '';
        const rows = [
          ['Student', `${nameVal} (${degreeVal})`],
          ['Contact', `${emailVal} · ${phoneVal}`],
          ['Track', selectedTopicLabel ? `${trackVal} — ${selectedTopicLabel}` : trackVal],
          ['Notes', msgVal]
        ];
        rows.forEach(([k, v]) => {
          const line = document.createElement('div');
          const strong = document.createElement('strong');
          strong.textContent = `${k}: `;
          line.append(strong, document.createTextNode(v));
          summaryEl.appendChild(line);
        });
      }

      form.hidden = true;
      if (topicBanner) topicBanner.hidden = true;
      if (successBox) {
        successBox.hidden = false;
        successBox.focus();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        clearErrors();
        selectedTopicLabel = '';
        form.hidden = false;
        if (successBox) successBox.hidden = true;
        if (nameInput) nameInput.focus();
      });
    }
  }

  /* ========================================================================
     Boot Studio
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initEnquiryStudio();
    initKineticCanvas();
    initProjectsAndModal();
    initCoursePlayground();
  });
})();
