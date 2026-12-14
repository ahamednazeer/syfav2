/* ==========================================================================
   SYFA — Lumen Atelier · Interactive Studio Experience
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. BESPOKE SVG ARTWORK GENERATORS (Museum-Editorial Multi-Layer Vectors)
   -------------------------------------------------------------------------- */

function getRetinaScanSvg() {
  return `
    <svg viewBox="0 0 640 440" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrated optical retinal scan lens with neural triage contours">
      <defs>
        <linearGradient id="rs-bg" x1="0" y1="0" x2="640" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#EEF7F1"/>
          <stop offset="55%" stop-color="#FAF7F2"/>
          <stop offset="100%" stop-color="#FEF4DE"/>
        </linearGradient>
        <radialGradient id="rs-lens" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#14804A" stop-opacity="0.22"/>
          <stop offset="58%" stop-color="#14804A" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#14804A" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="440" fill="url(#rs-bg)"/>
      <!-- Subtle drafting grid -->
      <g stroke="#181614" stroke-opacity="0.055" stroke-width="1">
        <line x1="80" y1="0" x2="80" y2="440"/>
        <line x1="160" y1="0" x2="160" y2="440"/>
        <line x1="240" y1="0" x2="240" y2="440"/>
        <line x1="320" y1="0" x2="320" y2="440"/>
        <line x1="400" y1="0" x2="400" y2="440"/>
        <line x1="480" y1="0" x2="480" y2="440"/>
        <line x1="560" y1="0" x2="560" y2="440"/>
        <line x1="0" y1="110" x2="640" y2="110"/>
        <line x1="0" y1="220" x2="640" y2="220"/>
        <line x1="0" y1="330" x2="640" y2="330"/>
      </g>
      <!-- Botanical diagnostic halo -->
      <circle cx="320" cy="220" r="168" fill="url(#rs-lens)"/>
      <circle cx="320" cy="220" r="146" stroke="#14804A" stroke-opacity="0.28" stroke-width="1.5" stroke-dasharray="6 8"/>
      <circle cx="320" cy="220" r="112" fill="#FFFFFF" fill-opacity="0.86" stroke="#181614" stroke-opacity="0.14" stroke-width="1.5"/>
      <!-- Organic retinal aperture curves -->
      <path d="M226 220C254 166 386 166 414 220C386 274 254 274 226 220Z" fill="#DCFCE7" stroke="#14804A" stroke-width="2.2"/>
      <circle cx="320" cy="220" r="44" fill="#14804A"/>
      <circle cx="320" cy="220" r="24" fill="#181614"/>
      <circle cx="309" cy="209" r="7" fill="#FAF7F2"/>
      <!-- Heatmap focus ring & scan markers -->
      <circle cx="352" cy="200" r="18" fill="#F59E0B" fill-opacity="0.28" stroke="#F59E0B" stroke-width="2"/>
      <circle cx="352" cy="200" r="4.5" fill="#F59E0B"/>
      <path d="M196 130H174V152M444 130H466V152M196 310H174V288M444 310H466V288" stroke="#181614" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Neural waveform ribbon -->
      <path d="M56 352C122 352 140 314 196 314C252 314 268 364 320 364C372 364 394 304 452 304C510 304 532 346 584 346" stroke="#14804A" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.65"/>
      <!-- Clean floating studio calibration tags -->
      <rect x="44" y="48" width="136" height="36" rx="18" fill="#FFFFFF" stroke="#E7E0D5"/>
      <circle cx="64" cy="66" r="5" fill="#14804A"/>
      <rect x="78" y="62" width="76" height="8" rx="4" fill="#181614" fill-opacity="0.18"/>
      <rect x="466" y="346" width="130" height="44" rx="14" fill="#FFFFFF" stroke="#E7E0D5"/>
      <rect x="482" y="360" width="54" height="7" rx="3.5" fill="#14804A" fill-opacity="0.7"/>
      <rect x="482" y="373" width="92" height="6" rx="3" fill="#181614" fill-opacity="0.16"/>
    </svg>
  `;
}

function getPhishGuardSvg() {
  return `
    <svg viewBox="0 0 520 468" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Precision concentric threat radar and shield illustration">
      <defs>
        <radialGradient id="pg-glow" cx="50%" cy="48%" r="52%">
          <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.28"/>
          <stop offset="52%" stop-color="#C84B31" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#181614" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="520" height="468" fill="#1B1917"/>
      <circle cx="260" cy="232" r="200" fill="url(#pg-glow)"/>
      <!-- Concentric precision radar rings -->
      <circle cx="260" cy="232" r="174" stroke="#FAF7F2" stroke-opacity="0.12" stroke-width="1.2"/>
      <circle cx="260" cy="232" r="134" stroke="#FAF7F2" stroke-opacity="0.18" stroke-width="1.2" stroke-dasharray="5 7"/>
      <circle cx="260" cy="232" r="94" stroke="#F59E0B" stroke-opacity="0.45" stroke-width="1.5"/>
      <line x1="260" y1="42" x2="260" y2="422" stroke="#FAF7F2" stroke-opacity="0.09"/>
      <line x1="70" y1="232" x2="450" y2="232" stroke="#FAF7F2" stroke-opacity="0.09"/>
      <!-- Radar sweep wedge -->
      <path d="M260 232L374 118A162 162 0 0 1 420 232Z" fill="#F59E0B" fill-opacity="0.14"/>
      <!-- Geometric studio shield -->
      <path d="M260 132L334 162V232C334 282 299 318 260 334C221 318 186 282 186 232V162L260 132Z" fill="#25221E" stroke="#FAF7F2" stroke-opacity="0.88" stroke-width="2.2"/>
      <path d="M260 154L314 176V228C314 266 288 294 260 307C232 294 206 266 206 228V176L260 154Z" fill="#14804A" fill-opacity="0.22" stroke="#14804A" stroke-width="1.8"/>
      <path d="M239 233L254 248L285 214" stroke="#DCFCE7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Intercepted anomaly beacons -->
      <circle cx="364" cy="148" r="11" fill="#C84B31" fill-opacity="0.28"/>
      <circle cx="364" cy="148" r="5" fill="#F59E0B"/>
      <circle cx="144" cy="296" r="10" fill="#14804A" fill-opacity="0.32"/>
      <circle cx="144" cy="296" r="4.5" fill="#DCFCE7"/>
      <circle cx="378" cy="306" r="8" fill="#FAF7F2" fill-opacity="0.2"/>
      <circle cx="378" cy="306" r="3.5" fill="#FAF7F2"/>
      <!-- Crisp telemetry bar accents -->
      <rect x="44" y="388" width="144" height="36" rx="18" fill="#25221E" stroke="#FAF7F2" stroke-opacity="0.14"/>
      <circle cx="66" cy="406" r="5" fill="#F59E0B"/>
      <rect x="82" y="402" width="84" height="8" rx="4" fill="#FAF7F2" fill-opacity="0.45"/>
    </svg>
  `;
}

function getCourseDiagramSvg(trackId, activeStageIndex) {
  const stageHighlights = [0, 1, 2, 3].map((idx) => idx === activeStageIndex);

  if (trackId === 'python-ai') {
    return `
      <svg viewBox="0 0 560 420" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive Python and Applied AI workflow diagram">
        <rect width="560" height="420" fill="#FAF7F2"/>
        <circle cx="470" cy="86" r="92" fill="#DCFCE7" fill-opacity="0.7"/>
        <circle cx="96" cy="336" r="76" fill="#FEF3C7" fill-opacity="0.8"/>
        <!-- Connection Paths -->
        <path d="M138 150H210M348 150H416M278 192V244M348 292H416" stroke="#181614" stroke-opacity="0.25" stroke-width="2.2" stroke-dasharray="5 5"/>
        <!-- Stage 0: Clean Data -->
        <g>
          <rect x="36" y="102" width="110" height="96" rx="20" fill="${stageHighlights[0] ? '#14804A' : '#FFFFFF'}" stroke="${stageHighlights[0] ? '#14804A' : '#D8CFC0'}" stroke-width="2"/>
          <circle cx="64" cy="134" r="10" fill="${stageHighlights[0] ? '#DCFCE7' : '#DCFCE7'}"/>
          <rect x="54" y="156" width="70" height="8" rx="4" fill="${stageHighlights[0] ? '#FFFFFF' : '#181614'}" fill-opacity="${stageHighlights[0] ? '0.92' : '0.78'}"/>
          <rect x="54" y="172" width="48" height="6" rx="3" fill="${stageHighlights[0] ? '#DCFCE7' : '#5A544C'}" fill-opacity="0.55"/>
        </g>
        <!-- Stage 1: Model Core -->
        <g>
          <rect x="208" y="88" width="142" height="114" rx="22" fill="${stageHighlights[1] ? '#14804A' : '#FFFFFF'}" stroke="${stageHighlights[1] ? '#14804A' : '#D8CFC0'}" stroke-width="2"/>
          <circle cx="250" cy="134" r="14" stroke="${stageHighlights[1] ? '#FFFFFF' : '#14804A'}" stroke-width="2.2"/>
          <circle cx="306" cy="134" r="14" stroke="${stageHighlights[1] ? '#FEF3C7' : '#F59E0B'}" stroke-width="2.2"/>
          <line x1="264" y1="134" x2="292" y2="134" stroke="${stageHighlights[1] ? '#FFFFFF' : '#181614'}" stroke-width="2"/>
          <rect x="234" y="168" width="90" height="8" rx="4" fill="${stageHighlights[1] ? '#FFFFFF' : '#181614'}" fill-opacity="0.82"/>
        </g>
        <!-- Stage 2: FastAPI Inference -->
        <g>
          <rect x="208" y="244" width="142" height="96" rx="20" fill="${stageHighlights[2] ? '#14804A' : '#FFFFFF'}" stroke="${stageHighlights[2] ? '#14804A' : '#D8CFC0'}" stroke-width="2"/>
          <path d="M234 282L248 294L234 306" stroke="${stageHighlights[2] ? '#DCFCE7' : '#2563EB'}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="260" y="286" width="66" height="8" rx="4" fill="${stageHighlights[2] ? '#FFFFFF' : '#181614'}" fill-opacity="0.8"/>
          <rect x="234" y="314" width="88" height="6" rx="3" fill="${stageHighlights[2] ? '#DCFCE7' : '#5A544C'}" fill-opacity="0.55"/>
        </g>
        <!-- Stage 3: Live Evaluation UI -->
        <g>
          <rect x="412" y="114" width="112" height="206" rx="22" fill="${stageHighlights[3] ? '#14804A' : '#FFFFFF'}" stroke="${stageHighlights[3] ? '#14804A' : '#D8CFC0'}" stroke-width="2"/>
          <path d="M432 232C448 206 462 216 474 188C486 160 494 170 506 148" stroke="${stageHighlights[3] ? '#FEF3C7' : '#14804A'}" stroke-width="3" stroke-linecap="round"/>
          <circle cx="506" cy="148" r="5" fill="${stageHighlights[3] ? '#FEF3C7' : '#F59E0B'}"/>
          <rect x="432" y="260" width="72" height="8" rx="4" fill="${stageHighlights[3] ? '#FFFFFF' : '#181614'}" fill-opacity="0.82"/>
          <rect x="432" y="278" width="52" height="8" rx="4" fill="${stageHighlights[3] ? '#DCFCE7' : '#14804A'}" fill-opacity="0.5"/>
        </g>
        <text x="54" y="88" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#5A544C">01 · DATA</text>
        <text x="238" y="74" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#5A544C">02 · MODEL</text>
        <text x="234" y="362" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#5A544C">03 · API LAYER</text>
        <text x="424" y="100" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#5A544C">04 · LIVE APP</text>
      </svg>
    `;
  }

  if (trackId === 'fullstack-web') {
    return `
      <svg viewBox="0 0 560 420" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive Full-Stack Web architecture diagram">
        <rect width="560" height="420" fill="#FAF7F2"/>
        <circle cx="110" cy="96" r="84" fill="#DBEAFE" fill-opacity="0.72"/>
        <circle cx="468" cy="322" r="88" fill="#DCFCE7" fill-opacity="0.72"/>
        <!-- Flow arrows -->
        <path d="M196 156H246M366 156H414M306 206V254" stroke="#181614" stroke-opacity="0.28" stroke-width="2.2" stroke-dasharray="5 5"/>
        <!-- Stage 0: React UI -->
        <rect x="42" y="96" width="156" height="122" rx="22" fill="${stageHighlights[0] ? '#2563EB' : '#FFFFFF'}" stroke="${stageHighlights[0] ? '#2563EB' : '#D8CFC0'}" stroke-width="2"/>
        <circle cx="64" cy="118" r="4.5" fill="${stageHighlights[0] ? '#DBEAFE' : '#C84B31'}"/>
        <circle cx="78" cy="118" r="4.5" fill="${stageHighlights[0] ? '#FEF3C7' : '#F59E0B'}"/>
        <circle cx="92" cy="118" r="4.5" fill="${stageHighlights[0] ? '#DCFCE7' : '#14804A'}"/>
        <rect x="60" y="138" width="120" height="32" rx="10" fill="${stageHighlights[0] ? 'rgba(255,255,255,0.18)' : '#F1ECE3'}"/>
        <rect x="60" y="182" width="76" height="14" rx="7" fill="${stageHighlights[0] ? '#FFFFFF' : '#2563EB'}" fill-opacity="0.88"/>
        <!-- Stage 1: Node / Express API -->
        <rect x="246" y="106" width="120" height="100" rx="22" fill="${stageHighlights[1] ? '#14804A' : '#FFFFFF'}" stroke="${stageHighlights[1] ? '#14804A' : '#D8CFC0'}" stroke-width="2"/>
        <rect x="270" y="134" width="72" height="10" rx="5" fill="${stageHighlights[1] ? '#FFFFFF' : '#14804A'}"/>
        <rect x="270" y="154" width="54" height="8" rx="4" fill="${stageHighlights[1] ? '#DCFCE7' : '#5A544C'}" fill-opacity="0.65"/>
        <rect x="270" y="172" width="66" height="8" rx="4" fill="${stageHighlights[1] ? '#DCFCE7' : '#5A544C'}" fill-opacity="0.4"/>
        <!-- Stage 2: Database -->
        <rect x="234" y="254" width="144" height="102" rx="22" fill="${stageHighlights[2] ? '#181614' : '#FFFFFF'}" stroke="${stageHighlights[2] ? '#181614' : '#D8CFC0'}" stroke-width="2"/>
        <ellipse cx="306" cy="284" rx="40" ry="12" fill="${stageHighlights[2] ? '#F59E0B' : '#FEF3C7'}" stroke="${stageHighlights[2] ? '#F59E0B' : '#F59E0B'}" stroke-width="1.8"/>
        <path d="M266 284V322C266 329 284 334 306 334C328 334 346 329 346 322V284" stroke="${stageHighlights[2] ? '#FAF7F2' : '#181614'}" stroke-width="2"/>
        <!-- Stage 3: Live Deploy -->
        <rect x="414" y="106" width="108" height="100" rx="22" fill="${stageHighlights[3] ? '#14804A' : '#FFFFFF'}" stroke="${stageHighlights[3] ? '#14804A' : '#D8CFC0'}" stroke-width="2"/>
        <path d="M452 156L466 170L490 142" stroke="${stageHighlights[3] ? '#FFFFFF' : '#14804A'}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="58" y="82" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#5A544C">01 · CLIENT UI</text>
        <text x="260" y="92" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#5A544C">02 · REST API</text>
        <text x="248" y="378" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#5A544C">03 · DATA STORE</text>
        <text x="424" y="92" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#5A544C">04 · DEPLOY</text>
      </svg>
    `;
  }

  if (trackId === 'java-systems') {
    return `
      <svg viewBox="0 0 560 420" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive Java Full-Stack and Spring layered architecture diagram">
        <rect width="560" height="420" fill="#FAF7F2"/>
        <circle cx="460" cy="110" r="96" fill="#EDE9FE" fill-opacity="0.78"/>
        <circle cx="96" cy="316" r="76" fill="#DBEAFE" fill-opacity="0.65"/>
        <!-- Stacked clean architectural planes -->
        <rect x="74" y="64" width="412" height="64" rx="18" fill="${stageHighlights[0] ? '#5B21B6' : '#FFFFFF'}" stroke="${stageHighlights[0] ? '#5B21B6' : '#D8CFC0'}" stroke-width="2"/>
        <text x="102" y="101" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700" fill="${stageHighlights[0] ? '#FFFFFF' : '#181614'}">01 · Typed Controllers &amp; Validation</text>

        <rect x="74" y="144" width="412" height="64" rx="18" fill="${stageHighlights[1] ? '#14804A' : '#FFFFFF'}" stroke="${stageHighlights[1] ? '#14804A' : '#D8CFC0'}" stroke-width="2"/>
        <text x="102" y="181" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700" fill="${stageHighlights[1] ? '#FFFFFF' : '#181614'}">02 · Spring Service &amp; Auth Rules</text>

        <rect x="74" y="224" width="412" height="64" rx="18" fill="${stageHighlights[2] ? '#2563EB' : '#FFFFFF'}" stroke="${stageHighlights[2] ? '#2563EB' : '#D8CFC0'}" stroke-width="2"/>
        <text x="102" y="261" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700" fill="${stageHighlights[2] ? '#FFFFFF' : '#181614'}">03 · JPA Repositories &amp; SQL Schema</text>

        <rect x="74" y="304" width="412" height="64" rx="18" fill="${stageHighlights[3] ? '#181614' : '#FFFFFF'}" stroke="${stageHighlights[3] ? '#181614' : '#D8CFC0'}" stroke-width="2"/>
        <text x="102" y="341" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700" fill="${stageHighlights[3] ? '#FFFFFF' : '#181614'}">04 · Unit Tests &amp; Container Release</text>

        <!-- Vertical signal spine -->
        <line x1="444" y1="96" x2="444" y2="336" stroke="#181614" stroke-opacity="0.22" stroke-width="2"/>
        <circle cx="444" cy="96" r="7" fill="${stageHighlights[0] ? '#EDE9FE' : '#5B21B6'}"/>
        <circle cx="444" cy="176" r="7" fill="${stageHighlights[1] ? '#DCFCE7' : '#14804A'}"/>
        <circle cx="444" cy="256" r="7" fill="${stageHighlights[2] ? '#DBEAFE' : '#2563EB'}"/>
        <circle cx="444" cy="336" r="7" fill="${stageHighlights[3] ? '#FEF3C7' : '#F59E0B'}"/>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 560 420" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive Cybersecurity and Cloud Defense diagram">
      <rect width="560" height="420" fill="#FAF7F2"/>
      <circle cx="280" cy="210" r="144" fill="#FEF3C7" fill-opacity="0.5"/>
      <circle cx="280" cy="210" r="102" stroke="#181614" stroke-opacity="0.16" stroke-dasharray="5 6" stroke-width="1.5"/>
      <!-- Central security core -->
      <circle cx="280" cy="210" r="46" fill="#181614"/>
      <path d="M280 186L302 195V212C302 226 292 236 280 241C268 236 258 226 258 212V195L280 186Z" stroke="#DCFCE7" stroke-width="2.2"/>
      <!-- 4 orbital defense & cloud nodes -->
      <rect x="44" y="64" width="160" height="72" rx="18" fill="${stageHighlights[0] ? '#C84B31' : '#FFFFFF'}" stroke="${stageHighlights[0] ? '#C84B31' : '#D8CFC0'}" stroke-width="2"/>
      <text x="64" y="105" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="${stageHighlights[0] ? '#FFFFFF' : '#181614'}">01 · Packet Audit</text>

      <rect x="356" y="64" width="160" height="72" rx="18" fill="${stageHighlights[1] ? '#14804A' : '#FFFFFF'}" stroke="${stageHighlights[1] ? '#14804A' : '#D8CFC0'}" stroke-width="2"/>
      <text x="376" y="105" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="${stageHighlights[1] ? '#FFFFFF' : '#181614'}">02 · App Hardening</text>

      <rect x="44" y="284" width="160" height="72" rx="18" fill="${stageHighlights[2] ? '#2563EB' : '#FFFFFF'}" stroke="${stageHighlights[2] ? '#2563EB' : '#D8CFC0'}" stroke-width="2"/>
      <text x="64" y="325" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="${stageHighlights[2] ? '#FFFFFF' : '#181614'}">03 · Docker &amp; CI</text>

      <rect x="356" y="284" width="160" height="72" rx="18" fill="${stageHighlights[3] ? '#181614' : '#FFFFFF'}" stroke="${stageHighlights[3] ? '#181614' : '#D8CFC0'}" stroke-width="2"/>
      <text x="376" y="325" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="${stageHighlights[3] ? '#FFFFFF' : '#181614'}">04 · Cloud Alerts</text>
    </svg>
  `;
}

/* --------------------------------------------------------------------------
   2. CURATED STUDIO CATALOG DATA (Honest Representative Builds)
   -------------------------------------------------------------------------- */

const FAN_TRACKS = [
  {
    id: 'ai-vision',
    filter: 'ai',
    headline: 'Computer Vision & Medical AI',
    caption: 'Build, evaluate, and deploy a live diagnostic vision model from clean notebooks to an interactive web interface.'
  },
  {
    id: 'fullstack',
    filter: 'web',
    headline: 'Full-Stack Web Products',
    caption: 'Design real multi-role web apps with clean REST APIs, database schemas, authentication, and live deployment.'
  },
  {
    id: 'cyber',
    filter: 'cyber',
    headline: 'Cybersecurity & Threat Detection',
    caption: 'Inspect URLs, emails, and network behavior in real time with transparent scoring rules you can explain in viva.'
  },
  {
    id: 'iot',
    filter: 'iot',
    headline: 'Smart IoT & Edge Telemetry',
    caption: 'Connect sensor streams, edge anomaly alerts, and live dashboards for real-world environmental monitoring.'
  },
  {
    id: 'cloud',
    filter: 'iot',
    headline: 'Cloud & Distributed Systems',
    caption: 'Architect queue-backed services, containerized APIs, and resilient booking flows built for concurrency.'
  }
];

const PROJECTS = [
  {
    id: 'retinascan-ai',
    title: 'RetinaScan AI Triage',
    categoryLabel: 'AI & Vision',
    domains: ['ai'],
    pillClass: 'topic-pill--sage',
    layout: 'wide',
    stagger: false,
    hook: 'Early diabetic retinopathy screening with explainable heatmaps built for real-time clinical review.',
    mediaType: 'svg',
    getSvg: getRetinaScanSvg,
    story: 'Students build an end-to-end medical imaging assistant that accepts retinal fundus scans, runs a fine-tuned convolutional backbone, and overlays Grad-CAM attention maps so clinicians and examiners can visually verify why a scan was flagged.',
    outcome: 'You graduate with a reproducible training notebook, clean FastAPI inference service, and a responsive triage interface—zero black-box guesswork.',
    degrees: ['B.E. / B.Tech CSE & AI/DS', 'MCA', 'M.Sc. Computer Science'],
    architecture: [
      { title: 'Image Preprocessing Pipeline', desc: 'Circular crop, contrast normalization (CLAHE), and reproducible dataset splits in PyTorch.' },
      { title: 'Transfer Learning & Explainability', desc: 'Fine-tuned EfficientNet classifier paired with Grad-CAM visual heatmaps for every prediction.' },
      { title: 'FastAPI Inference Server', desc: 'Typed REST endpoint returning confidence scores, risk tiers, and encoded overlay imagery.' },
      { title: 'Clinical Review Workspace', desc: 'Clean web dashboard with scan upload, heatmap opacity slider, and downloadable PDF summary.' }
    ],
    stack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'React', 'Grad-CAM'],
    reviews: [
      { stage: 'Zeroth Review', title: 'Problem Statement & Dataset Ethics', detail: 'Define clinical triage scope, select a vetted open dataset, and lock clear accuracy and recall baselines.' },
      { stage: '1st Review', title: 'Baseline Model & Data Pipeline', detail: 'Demonstrate clean preprocessing notebooks, class-balance handling, and confusion matrix comparisons.' },
      { stage: '2nd Review', title: 'Explainable Inference + Live API', detail: 'Run live scan predictions with Grad-CAM overlays connected to the web dashboard.' },
      { stage: 'Final Viva', title: 'Live Demo & Architecture Defense', detail: 'Walk examiners confidently through false-negative tradeoffs, model weights, and failure cases.' }
    ]
  },
  {
    id: 'campusflow-placement',
    title: 'CampusFlow Placement Platform',
    categoryLabel: 'Web & Full-Stack',
    domains: ['web'],
    pillClass: 'topic-pill--cobalt',
    layout: 'tall',
    stagger: true,
    hook: 'A calm multi-role placement portal connecting students, department coordinators, and hiring drives.',
    mediaType: 'image',
    imageSrc: '../assets/art-kinetic-totems.jpg',
    imageAlt: 'Colorful cobalt, mint, marigold, and coral modular blocks representing connected campus placement workflows',
    objectPosition: '50% 50%',
    story: 'Built to replace messy spreadsheets during campus recruitment season, CampusFlow gives students a clean profile and eligibility view while coordinators track drive shortlists, interview rounds, and automated notifications from one workspace.',
    outcome: 'Every student writes the role-based permissions, eligibility query engine, and frontend state flows cleanly from first commit to deployed URL.',
    degrees: ['B.E. / B.Tech CSE & IT', 'MCA', 'BCA', 'Diploma CS'],
    architecture: [
      { title: 'Role-Based Auth & Profiles', desc: 'JWT session security with distinct views for Student, Placement Coordinator, and Department Admin.' },
      { title: 'Smart Eligibility Rule Engine', desc: 'Server-side CGPA, backlog, and branch filters that compute drive eligibility instantaneously.' },
      { title: 'Pipeline & Interview Tracker', desc: 'Stage transitions from Applied → Aptitude → Technical → Offer with clean audit timestamps.' },
      { title: 'Analytics & Export Layer', desc: 'Department-level drive summaries and clean CSV exports for college reporting.' }
    ],
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'JWT'],
    reviews: [
      { stage: 'Zeroth Review', title: 'Role Matrix & Schema Blueprint', detail: 'Present entity relationships for students, drives, rounds, and role permissions.' },
      { stage: '1st Review', title: 'Auth & Eligibility Engine', detail: 'Demo live student onboarding, resume links, and instant eligibility filtering.' },
      { stage: '2nd Review', title: 'Coordinator Workflow & Shortlisting', detail: 'Walk through multi-round candidate status transitions and notification triggers.' },
      { stage: 'Final Viva', title: 'End-to-End Live Deployment', detail: 'Defend database indexing, authorization guards, and edge-case validation live.' }
    ]
  },
  {
    id: 'phishguard-radar',
    title: 'PhishGuard Live Threat Radar',
    categoryLabel: 'Cybersecurity',
    domains: ['cyber'],
    pillClass: 'topic-pill--coral',
    layout: 'tall',
    stagger: false,
    hook: 'Real-time phishing URL and email header inspection with transparent risk explanations.',
    mediaType: 'svg',
    getSvg: getPhishGuardSvg,
    story: 'Instead of returning a mysterious red warning, PhishGuard breaks down suspicious links and email headers into readable signals—lookalike domains, certificate age, redirect chains, and lexical patterns—so users and security analysts see why a link is unsafe.',
    outcome: 'You learn practical defensive security engineering by pairing deterministic heuristic checks with a lightweight ML classifier.',
    degrees: ['B.E. / B.Tech CSE & Cybersecurity', 'MCA', 'B.Sc. IT'],
    architecture: [
      { title: 'URL & Header Parser', desc: 'Extracts SPF/DKIM alignment, punycode homoglyphs, subdomain depth, and redirect hops safely.' },
      { title: 'Hybrid Scoring Engine', desc: 'Combines fast rule-based indicators with a trained scikit-learn lexical model.' },
      { title: 'Browser Extension & API', desc: 'Optional lightweight browser check communicating with a rate-limited FastAPI backend.' },
      { title: 'Threat Breakdown Console', desc: 'Clean visual timeline highlighting every triggered security signal in plain English.' }
    ],
    stack: ['Python', 'FastAPI', 'Scikit-Learn', 'DNS / TLS Analysis', 'TypeScript'],
    reviews: [
      { stage: 'Zeroth Review', title: 'Threat Taxonomy & Attack Vectors', detail: 'Map common campus and enterprise phishing tactics plus safe sandbox testing rules.' },
      { stage: '1st Review', title: 'Feature Extractor & Heuristics', detail: 'Demonstrate lexical, domain-age, and header parsing against curated benign and malicious samples.' },
      { stage: '2nd Review', title: 'Hybrid Scoring & Live Scanner UI', detail: 'Test real-time URL classification with factor-by-factor explainability cards.' },
      { stage: 'Final Viva', title: 'Precision, False Positives & Hardening', detail: 'Explain evasion resistance, safe link handling, and API rate-limiting decisions.' }
    ]
  },
  {
    id: 'coldchain-iot',
    title: 'ColdChain Smart IoT Monitor',
    categoryLabel: 'IoT & Cloud',
    domains: ['iot'],
    pillClass: 'topic-pill--apricot',
    layout: 'wide',
    stagger: true,
    hook: 'Live temperature and humidity telemetry with edge excursion alerts for vaccine and food transit.',
    mediaType: 'image',
    imageSrc: '../assets/art-tactile-hardware.jpg',
    imageAlt: 'Precision brushed aluminum and emerald modular sensor hardware modules connected with braided cables',
    objectPosition: '66% 52%',
    story: 'ColdChain simulates or connects real ESP32 environmental sensors to stream cold-storage readings over MQTT, detect threshold excursions right at the edge, and trigger live dashboard alerts with full excursion logs.',
    outcome: 'Works seamlessly with physical microcontroller kits or a studio hardware simulator—ideal whether your department requires hardware demos or pure cloud telemetry.',
    degrees: ['B.E. / B.Tech CSE, IT & ECE', 'Diploma', 'MCA'],
    architecture: [
      { title: 'Sensor / Simulator Edge Node', desc: 'ESP32 firmware (or Python MQTT emitter) sampling temperature, humidity, and door-open state.' },
      { title: 'MQTT Broker & Ingestion Worker', desc: 'Lightweight pub/sub broker persisting time-series readings with automatic reconnect logic.' },
      { title: 'Excursion Alert Engine', desc: 'Rolling window rules that detect sustained cold-chain breaches and log incident windows.' },
      { title: 'Live Fleet Telemetry Dashboard', desc: 'Real-time WebSocket charts with per-crate health status and audit report export.' }
    ],
    stack: ['ESP32 / Python', 'MQTT', 'Node.js', 'TimescaleDB / SQLite', 'WebSockets', 'React'],
    reviews: [
      { stage: 'Zeroth Review', title: 'Hardware/Simulator Topology', detail: 'Finalize sensor parameters, alert thresholds, and MQTT topic design.' },
      { stage: '1st Review', title: 'Live Telemetry Stream', detail: 'Demonstrate real-time readings flowing from node to database with zero dropped packets.' },
      { stage: '2nd Review', title: 'Breach Detection & Alerts', detail: 'Trigger controlled temperature excursions and show instant dashboard alerts.' },
      { stage: 'Final Viva', title: 'Offline Buffering & Reliability', detail: 'Defend network drop recovery, sampling cadence, and power tradeoffs.' }
    ]
  },
  {
    id: 'mediqueue-cloud',
    title: 'MediQueue Distributed Booking',
    categoryLabel: 'IoT & Cloud',
    domains: ['iot', 'web'],
    pillClass: 'topic-pill--periwinkle',
    layout: 'wide',
    stagger: false,
    hook: 'Queue-backed outpatient slot booking engineered to prevent double-booking under heavy clinic rush.',
    mediaType: 'image',
    imageSrc: '../assets/art-isometric-system.jpg',
    imageAlt: 'Isometric architectural blueprint of connected distributed servers, queues, and service nodes',
    objectPosition: '50% 50%',
    story: 'Morning hospital booking surges break naive CRUD apps. MediQueue teaches real systems engineering: Redis locks, asynchronous confirmation queues, clean Dockerized services, and live patient wait-time estimates.',
    outcome: 'Gives final-year students a standout systems architecture story to present during both college reviews and technical interviews.',
    degrees: ['B.E. / B.Tech CSE & IT', 'MCA', 'B.Sc. CS'],
    architecture: [
      { title: 'API Gateway & Slot Service', desc: 'Clean REST interface serving doctor schedules, clinic rooms, and live queue positions.' },
      { title: 'Concurrency & Lock Layer', desc: 'Atomic Redis slot reservations ensuring two patients never claim the same appointment.' },
      { title: 'Async Notification Worker', desc: 'Background queue dispatching token updates and delay recalculations cleanly.' },
      { title: 'Docker Compose & Health Checks', desc: 'One-command reproducible local deployment with service health monitoring.' }
    ],
    stack: ['Java Spring Boot / Node', 'PostgreSQL', 'Redis', 'Docker', 'React'],
    reviews: [
      { stage: 'Zeroth Review', title: 'Concurrency Problem & System Diagram', detail: 'Illustrate race conditions in standard booking apps and propose atomic locking.' },
      { stage: '1st Review', title: 'Core Services & Database Model', detail: 'Demo clinic schedules, doctor slots, and transactional booking APIs.' },
      { stage: '2nd Review', title: 'Load Test & Queue Worker', detail: 'Run simulated concurrent booking bursts showing zero double-bookings.' },
      { stage: 'Final Viva', title: 'Containerized Deployment & Scaling', detail: 'Walk through Docker orchestration, failure retries, and live queue recovery.' }
    ]
  },
  {
    id: 'documind-assistant',
    title: 'DocuMind Technical AI Assistant',
    categoryLabel: 'AI & Vision',
    domains: ['ai'],
    pillClass: 'topic-pill--sage',
    layout: 'tall',
    stagger: true,
    hook: 'Citation-grounded search across lab manuals, lecture PDFs, and engineering documentation.',
    mediaType: 'image',
    imageSrc: '../assets/art-glass-sculpture.jpg',
    imageAlt: 'Luminous brass and crystal architectural prism representing structured knowledge retrieval',
    objectPosition: '64% 48%',
    story: 'Generic chatbots hallucinate. DocuMind implements clean Retrieval-Augmented Generation (RAG) that chunks uploaded technical PDFs, indexes vector embeddings locally, and answers student questions with exact page-number citations.',
    outcome: 'You master chunking strategies, embedding search, prompt grounding, and citation verification—skills directly sought in modern AI roles.',
    degrees: ['B.E. / B.Tech CSE, IT & AI/DS', 'MCA', 'M.Sc. Data Science'],
    architecture: [
      { title: 'Document Ingestion & Chunking', desc: 'Extracts clean sections, headings, and page metadata from uploaded technical PDFs.' },
      { title: 'Hybrid Vector Retrieval', desc: 'Combines dense sentence embeddings with keyword matching for high-precision recall.' },
      { title: 'Grounded Answer Synthesis', desc: 'Strict citation prompts that refuse to fabricate answers outside retrieved context.' },
      { title: 'Split Reader & Source Drawer', desc: 'Highlights the exact quoted passage alongside every generated explanation.' }
    ],
    stack: ['Python', 'FastAPI', 'FAISS / Chroma', 'Sentence Transformers', 'React'],
    reviews: [
      { stage: 'Zeroth Review', title: 'RAG Pipeline & Hallucination Controls', detail: 'Define retrieval metrics, chunk overlap strategy, and citation verification rules.' },
      { stage: '1st Review', title: 'PDF Indexing & Semantic Search', detail: 'Demonstrate accurate top-k passage retrieval across real technical handbooks.' },
      { stage: '2nd Review', title: 'Citation-Linked Chat Interface', detail: 'Query uploaded documents live and click citations to inspect exact source pages.' },
      { stage: 'Final Viva', title: 'Retrieval Quality & Guardrails', detail: 'Present evaluation test cases showing graceful fallback when answers are absent.' }
    ]
  }
];

const COURSE_TRACKS = {
  'python-ai': {
    label: 'Python & AI',
    badge: 'Flagship Track · Beginner to Applied Builder',
    title: 'Python & Applied AI Studio',
    desc: 'Move beyond syntax tutorials by building real data pipelines, classical ML models, and deployed FastAPI services with clean Python code you can explain line by line.',
    capstone: 'Build and deploy an explainable document or image classifier with a clean web interface.',
    tools: ['Python 3', 'Pandas', 'Scikit-Learn', 'PyTorch', 'FastAPI', 'Git'],
    format: 'Weekday & weekend batches · Live mentor code reviews · Syllabus & schedule shared on enquiry',
    stages: [
      { label: '01 Clean Data', detail: 'Structure messy CSVs, JSON feeds, and image folders using Pythonic functions and Pandas.' },
      { label: '02 Train Models', detail: 'Evaluate baselines, avoid data leakage, and tune neural or tabular models cleanly.' },
      { label: '03 Serve API', detail: 'Wrap trained weights inside typed FastAPI endpoints with validation and health checks.' },
      { label: '04 Ship Live', detail: 'Connect your model to an interactive demo interface ready for portfolios and college panels.' }
    ],
    complementary: [
      {
        title: 'Django Backend Studio',
        format: 'Practical Backend Track · Project-Based',
        desc: 'Master clean relational modeling, authentication, admin workflows, and REST APIs with Python & Django.'
      },
      {
        title: 'Applied Machine Learning Lab',
        format: 'Focused AI Track · Notebook to Demo',
        desc: 'Feature engineering, model evaluation, computer vision basics, and honest error analysis on real datasets.'
      }
    ]
  },
  'fullstack-web': {
    label: 'Full-Stack Web',
    badge: 'Flagship Track · Frontend to Deployed API',
    title: 'MERN Full-Stack Product Studio',
    desc: 'Learn modern JavaScript, responsive React interfaces, clean Node & Express APIs, and database modeling by shipping real multi-user web applications from scratch.',
    capstone: 'Ship a multi-role campus or studio web app with authentication, search, and cloud deployment.',
    tools: ['HTML & CSS', 'JavaScript / TS', 'React', 'Node.js', 'Express', 'MongoDB / SQL'],
    format: 'Small mentored cohorts · Weekly pull-request feedback · Syllabus shared on enquiry',
    stages: [
      { label: '01 Craft UI', detail: 'Build accessible, responsive layouts and clean React component hierarchies.' },
      { label: '02 Design APIs', detail: 'Write structured Express routes, validation middleware, and secure session handling.' },
      { label: '03 Model Data', detail: 'Design clean document and relational schemas that stay fast as real records grow.' },
      { label: '04 Deploy Live', detail: 'Configure environment variables, build checks, and live URLs you can share anywhere.' }
    ],
    complementary: [
      {
        title: 'Modern React & UI Craft',
        format: 'Frontend Specialist Track · Hands-On',
        desc: 'Component architecture, accessible forms, smooth state flows, and responsive design craft.'
      },
      {
        title: 'Backend APIs & Databases',
        format: 'Server Engineering Track · Hands-On',
        desc: 'Authentication, relational SQL queries, caching fundamentals, and clean error handling.'
      }
    ]
  },
  'java-systems': {
    label: 'Java Systems',
    badge: 'Flagship Track · Clean OOP to Spring Boot',
    title: 'Java Full-Stack & Spring Studio',
    desc: 'Build strong software engineering fundamentals in Java—moving deliberately from crisp object-oriented design to production-style Spring Boot services and SQL databases.',
    capstone: 'Architect a layered booking or inventory system with Spring Boot, PostgreSQL, and automated tests.',
    tools: ['Core Java', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'JUnit', 'React'],
    format: 'Structured studio sessions · Line-by-line OOP & architecture critiques',
    stages: [
      { label: '01 Clean OOP', detail: 'Write readable classes, interfaces, collections, and exception flows without bloat.' },
      { label: '02 Spring Core', detail: 'Structure controllers, services, DTOs, and role-based security cleanly.' },
      { label: '03 SQL & JPA', detail: 'Design normalized tables, joins, transactions, and clean repository queries.' },
      { label: '04 Test & Ship', detail: 'Verify core business rules with JUnit tests and package your service with Docker.' }
    ],
    complementary: [
      {
        title: 'Core Java & Problem Solving',
        format: 'Foundations Track · Ideal for 2nd–3rd Year',
        desc: 'Collections, streams, clean OOP design patterns, and structured debugging habits.'
      },
      {
        title: 'Spring Boot Microservices Lab',
        format: 'Systems Track · API & Deployment',
        desc: 'Service contracts, centralized error handling, API documentation, and containerized runs.'
      }
    ]
  },
  'cyber-cloud': {
    label: 'Cybersecurity & Cloud',
    badge: 'Flagship Track · Defensive Security & DevOps',
    title: 'Cybersecurity & Cloud Foundations',
    desc: 'Understand how real web applications break and how engineers defend, containerize, and monitor them across Linux servers and modern cloud pipelines.',
    capstone: 'Harden a live web application, containerize its stack, and build an automated security audit report.',
    tools: ['Linux & Networking', 'OWASP Top 10', 'Docker', 'CI/CD Pipelines', 'Cloud Deploy', 'Git'],
    format: 'Lab-first practical sessions · Ethical defense sandbox · Syllabus shared on enquiry',
    stages: [
      { label: '01 Network Labs', detail: 'Inspect HTTP, TLS, DNS, and packet flows so networking stops feeling abstract.' },
      { label: '02 App Security', detail: 'Identify and patch real auth flaws, injection risks, and misconfigurations ethically.' },
      { label: '03 Containers', detail: 'Package apps cleanly with Dockerfiles, Compose stacks, and repeatable CI checks.' },
      { label: '04 Observe Cloud', detail: 'Configure logs, health probes, and clean deployment checklists for live services.' }
    ],
    complementary: [
      {
        title: 'Ethical Web Security Lab',
        format: 'Defensive Security Track · Sandbox Labs',
        desc: 'Hands-on OWASP vulnerability testing, secure authentication design, and clear audit writeups.'
      },
      {
        title: 'Cloud & DevOps Essentials',
        format: 'Infrastructure Track · Linux to CI/CD',
        desc: 'Linux CLI fluency, Docker containers, automated Git workflows, and calm production deploys.'
      }
    ]
  }
};

/* --------------------------------------------------------------------------
   3. STATE & DOM REFERENCES
   -------------------------------------------------------------------------- */

const state = {
  activeFanIndex: 2,
  activeDomainFilter: 'all',
  activeProjectId: null,
  activeDrawerTab: 'story',
  activeCourseTrack: 'python-ai',
  activeCourseStage: 0,
  enquiryContext: '',
  lastFocusedElement: null
};

document.addEventListener('DOMContentLoaded', () => {
  initFloatingNav();
  initMobileSheet();
  initHeroFan();
  initProjectGallery();
  initStudioDrawer();
  initCourseCanvas();
  initProgramPreFillButtons();
  initEnquiryForm();
});

/* --------------------------------------------------------------------------
   4. FLOATING PILL NAV & MOBILE SUNLIT SHEET
   -------------------------------------------------------------------------- */

function initFloatingNav() {
  const navPill = document.querySelector('.nav-pill');
  if (!navPill) return;

  const updateScrollState = () => {
    navPill.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();
}

function initMobileSheet() {
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const sheet = document.getElementById('mobile-sheet');
  if (!openBtn || !closeBtn || !sheet) return;

  const openMenu = () => {
    sheet.classList.add('is-open');
    sheet.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    closeBtn.focus();
  };

  const closeMenu = () => {
    sheet.classList.remove('is-open');
    sheet.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    openBtn.focus();
  };

  openBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);

  sheet.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      sheet.classList.remove('is-open');
      sheet.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sheet.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   5. SIGNATURE CURVED 5-CARD HERO FAN
   -------------------------------------------------------------------------- */

function initHeroFan() {
  const cards = Array.from(document.querySelectorAll('.fan-card'));
  const dots = Array.from(document.querySelectorAll('.fan-dot'));
  const captionText = document.getElementById('fan-caption-text');
  const captionCta = document.getElementById('fan-caption-cta');
  const deck = document.getElementById('fan-deck');

  if (!cards.length || !captionText || !captionCta) return;

  const setActiveFan = (index, scrollIntoViewOnMobile = false) => {
    const safeIndex = Math.max(0, Math.min(FAN_TRACKS.length - 1, index));
    state.activeFanIndex = safeIndex;
    const track = FAN_TRACKS[safeIndex];

    cards.forEach((card, idx) => {
      const isActive = idx === safeIndex;
      card.setAttribute('data-active', String(isActive));
      card.setAttribute('aria-pressed', String(isActive));
    });

    dots.forEach((dot, idx) => {
      dot.setAttribute('aria-pressed', String(idx === safeIndex));
    });

    captionText.innerHTML = `<strong>${track.headline}</strong> — ${track.caption}`;
    captionCta.dataset.filterTarget = track.filter;

    if (scrollIntoViewOnMobile && window.innerWidth < 960 && deck) {
      const targetCard = cards[safeIndex];
      targetCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  cards.forEach((card, idx) => {
    card.addEventListener('mouseenter', () => {
      if (window.innerWidth >= 960) {
        setActiveFan(idx);
      }
    });
    card.addEventListener('focus', () => setActiveFan(idx));
    card.addEventListener('click', () => setActiveFan(idx, true));
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => setActiveFan(idx, true));
  });

  captionCta.addEventListener('click', (e) => {
    e.preventDefault();
    const filterKey = captionCta.dataset.filterTarget || 'all';
    applyProjectFilter(filterKey);
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth' });
    }
  });

  setActiveFan(state.activeFanIndex);
}

/* --------------------------------------------------------------------------
   6. ASYMMETRIC PROJECT EXHIBITION GALLERY + FILTERING
   -------------------------------------------------------------------------- */

function initProjectGallery() {
  const filterBtns = Array.from(document.querySelectorAll('.filter-pill'));
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyProjectFilter(btn.dataset.filter || 'all');
    });
  });

  renderProjectGallery();
}

function applyProjectFilter(filterKey) {
  state.activeDomainFilter = filterKey;
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.filter === filterKey));
  });
  renderProjectGallery();
}

function renderProjectGallery() {
  const gallery = document.getElementById('project-gallery');
  if (!gallery) return;

  const filtered = state.activeDomainFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.domains.includes(state.activeDomainFilter));

  gallery.classList.toggle('is-filtered', state.activeDomainFilter !== 'all');

  gallery.innerHTML = filtered.map((project) => {
    const mediaHtml = project.mediaType === 'svg'
      ? project.getSvg()
      : `<img src="${project.imageSrc}" alt="${project.imageAlt}" loading="lazy" style="object-position: ${project.objectPosition || '50% 50%'}">`;

    return `
      <button
        type="button"
        class="project-tile"
        data-project-id="${project.id}"
        data-layout="${project.layout}"
        data-stagger="${project.stagger ? 'true' : 'false'}"
        aria-label="Inspect representative project: ${project.title}"
      >
        <div class="project-tile__media">
          ${mediaHtml}
          <span class="project-tile__inspect" aria-hidden="true">Inspect build ↗</span>
        </div>
        <div class="project-tile__body">
          <span class="topic-pill ${project.pillClass}">${project.categoryLabel}</span>
          <h3 class="project-tile__title">${project.title}</h3>
          <p class="project-tile__hook">${project.hook}</p>
        </div>
      </button>
    `;
  }).join('');

  gallery.querySelectorAll('.project-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      openProjectDrawer(tile.dataset.projectId, tile);
    });
  });
}

/* --------------------------------------------------------------------------
   7. PROGRESSIVE DISCLOSURE SLIDE-OVER STUDIO DRAWER
   -------------------------------------------------------------------------- */

function initStudioDrawer() {
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.getElementById('drawer-close');
  const drawer = document.getElementById('studio-drawer');
  const tabs = Array.from(document.querySelectorAll('.drawer-tab'));
  const buildBtn = document.getElementById('drawer-build-cta');

  if (!backdrop || !closeBtn || !drawer || !buildBtn) return;

  backdrop.addEventListener('click', closeProjectDrawer);
  closeBtn.addEventListener('click', closeProjectDrawer);

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => switchDrawerTab(tab.dataset.tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = tabs[(idx + 1) % tabs.length];
        next.focus();
        switchDrawerTab(next.dataset.tab);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
        prev.focus();
        switchDrawerTab(prev.dataset.tab);
      }
    });
  });

  buildBtn.addEventListener('click', () => {
    const project = PROJECTS.find((p) => p.id === state.activeProjectId);
    closeProjectDrawer(false);
    if (project) {
      prefillEnquiry(`Project: ${project.title}`, 'Final-Year Project');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeProjectDrawer();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = drawer.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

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

function openProjectDrawer(projectId, triggerEl) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  state.activeProjectId = projectId;
  state.lastFocusedElement = triggerEl || document.activeElement;

  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('studio-drawer');
  const pillEl = document.getElementById('drawer-category-pill');
  const titleEl = document.getElementById('drawer-title');
  const storyPanel = document.getElementById('panel-story');
  const archPanel = document.getElementById('panel-architecture');
  const reviewsPanel = document.getElementById('panel-reviews');

  pillEl.className = `topic-pill ${project.pillClass}`;
  pillEl.textContent = project.categoryLabel;
  titleEl.textContent = project.title;

  const visualHtml = project.mediaType === 'svg'
    ? project.getSvg()
    : `<img src="${project.imageSrc}" alt="${project.imageAlt}" style="object-position: ${project.objectPosition || '50% 50%'}">`;

  storyPanel.innerHTML = `
    <div class="drawer-visual">${visualHtml}</div>
    <p class="drawer-section-label">What You Build</p>
    <p class="drawer-prose">${project.story}</p>
    <p class="drawer-section-label">Student Outcome</p>
    <p class="drawer-prose">${project.outcome}</p>
    <p class="drawer-section-label">Ideal For</p>
    <div class="drawer-chips">
      ${project.degrees.map((d) => `<span class="drawer-chip">${d}</span>`).join('')}
    </div>
  `;

  archPanel.innerHTML = `
    <p class="drawer-section-label">Module Flow</p>
    <div class="arch-flow">
      ${project.architecture.map((step, idx) => `
        <div class="arch-step">
          <span class="arch-step__badge">0${idx + 1}</span>
          <div>
            <span class="arch-step__title">${step.title}</span>
            <p class="arch-step__desc">${step.desc}</p>
          </div>
        </div>
      `).join('')}
    </div>
    <p class="drawer-section-label">Core Technologies</p>
    <div class="drawer-chips">
      ${project.stack.map((tech) => `<span class="drawer-chip">${tech}</span>`).join('')}
    </div>
  `;

  reviewsPanel.innerHTML = `
    <p class="drawer-section-label">How Mentors Guide Every College Milestone</p>
    <p class="drawer-prose">We pace your build around your department’s review calendar so you never scramble the night before a panel presentation.</p>
    <ol class="review-list">
      ${project.reviews.map((rev) => `
        <li class="review-item">
          <span class="review-item__stage">${rev.stage}</span>
          <span class="review-item__title">${rev.title}</span>
          <p class="review-item__detail">${rev.detail}</p>
        </li>
      `).join('')}
    </ol>
  `;

  switchDrawerTab('story');

  backdrop.classList.add('is-open');
  backdrop.setAttribute('aria-hidden', 'false');
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('drawer-open');

  const closeBtn = document.getElementById('drawer-close');
  if (closeBtn) closeBtn.focus();
}

function switchDrawerTab(tabKey) {
  state.activeDrawerTab = tabKey;
  document.querySelectorAll('.drawer-tab').forEach((tab) => {
    tab.setAttribute('aria-selected', String(tab.dataset.tab === tabKey));
  });
  document.querySelectorAll('.drawer-panel').forEach((panel) => {
    panel.hidden = panel.id !== `panel-${tabKey}`;
  });
}

function closeProjectDrawer(restoreFocus = true) {
  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('studio-drawer');
  if (!backdrop || !drawer) return;

  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('drawer-open');

  if (restoreFocus && state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
    state.lastFocusedElement.focus();
  }
}

/* --------------------------------------------------------------------------
   8. PRACTICAL COURSES — PLAYFUL INTERACTIVE TRACK CANVAS
   -------------------------------------------------------------------------- */

function initCourseCanvas() {
  const toggles = Array.from(document.querySelectorAll('.track-toggle'));
  toggles.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      selectCourseTrack(btn.dataset.track);
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = toggles[(idx + 1) % toggles.length];
        next.focus();
        selectCourseTrack(next.dataset.track);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = toggles[(idx - 1 + toggles.length) % toggles.length];
        prev.focus();
        selectCourseTrack(prev.dataset.track);
      }
    });
  });

  renderCourseTrack();
}

function selectCourseTrack(trackKey) {
  if (!COURSE_TRACKS[trackKey]) return;
  state.activeCourseTrack = trackKey;
  state.activeCourseStage = 0;

  document.querySelectorAll('.track-toggle').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.track === trackKey));
  });

  renderCourseTrack();
}

function renderCourseTrack() {
  const track = COURSE_TRACKS[state.activeCourseTrack];
  const stageContainer = document.getElementById('course-stage');
  const subgrid = document.getElementById('course-subgrid');
  if (!track || !stageContainer || !subgrid) return;

  const activeStage = track.stages[state.activeCourseStage] || track.stages[0];

  stageContainer.innerHTML = `
    <div class="course-stage__story">
      <span class="eyebrow"><span class="eyebrow__dot"></span>${track.badge}</span>
      <h3 class="display-md">${track.title}</h3>
      <p class="course-stage__desc">${track.desc}</p>
      <div class="capstone-callout">
        <span class="capstone-callout__label">Capstone You Build</span>
        <p class="capstone-callout__text">${track.capstone}</p>
      </div>
      <div class="course-tools" aria-label="Core tools covered">
        ${track.tools.map((t) => `<span class="tool-chip">${t}</span>`).join('')}
      </div>
      <div class="course-stage__meta">
        <p class="course-format-note">${track.format}</p>
        <button type="button" class="btn btn--primary" data-prefill-label="Course: ${track.title}" data-prefill-type="Practical Course">
          Request course syllabus <span class="btn__arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </div>

    <div class="course-canvas">
      <div class="course-canvas__svg" id="course-diagram-mount">
        ${getCourseDiagramSvg(state.activeCourseTrack, state.activeCourseStage)}
      </div>
      <div class="course-canvas__nodes" role="group" aria-label="Inspect build stages in this track">
        ${track.stages.map((st, idx) => `
          <button
            type="button"
            class="node-btn"
            data-stage-index="${idx}"
            aria-pressed="${idx === state.activeCourseStage}"
          >${st.label}</button>
        `).join('')}
      </div>
      <p class="course-canvas__caption" id="course-stage-caption" aria-live="polite">${activeStage.detail}</p>
    </div>
  `;

  subgrid.innerHTML = track.complementary.map((course) => `
    <article class="course-subcard">
      <div class="course-subcard__top">
        <span class="course-subcard__format">${course.format}</span>
        <h4 class="display-sm">${course.title}</h4>
        <p class="course-subcard__desc">${course.desc}</p>
      </div>
      <div class="course-subcard__footer">
        <button
          type="button"
          class="btn btn--subtle btn--sm"
          data-prefill-label="Course: ${course.title}"
          data-prefill-type="Practical Course"
        >
          Request course syllabus <span class="btn__arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  `).join('');

  // Bind interactive diagram stage buttons
  stageContainer.querySelectorAll('.node-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCourseStage = Number(btn.dataset.stageIndex) || 0;
      const svgMount = document.getElementById('course-diagram-mount');
      const captionEl = document.getElementById('course-stage-caption');
      if (svgMount) {
        svgMount.innerHTML = getCourseDiagramSvg(state.activeCourseTrack, state.activeCourseStage);
      }
      if (captionEl) {
        captionEl.textContent = track.stages[state.activeCourseStage].detail;
      }
      stageContainer.querySelectorAll('.node-btn').forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === state.activeCourseStage));
      });
    });
  });

  // Bind pre-fill buttons inside course stage & subgrid
  [stageContainer, subgrid].forEach((container) => {
    container.querySelectorAll('[data-prefill-label]').forEach((btn) => {
      btn.addEventListener('click', () => {
        prefillEnquiry(btn.dataset.prefillLabel, btn.dataset.prefillType);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   9. INTERNSHIPS / IPT / WORKSHOPS PRE-FILL WIRING
   -------------------------------------------------------------------------- */

function initProgramPreFillButtons() {
  document.querySelectorAll('.js-prefill-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      prefillEnquiry(btn.dataset.prefillLabel, btn.dataset.prefillType);
    });
  });
}

/* --------------------------------------------------------------------------
   10. CONVERSATIONAL STUDENT ENQUIRY FORM & LOCAL PROTOTYPE RECEIPT
   -------------------------------------------------------------------------- */

function prefillEnquiry(contextLabel, enquiryType) {
  state.enquiryContext = contextLabel || '';

  const banner = document.getElementById('enquiry-context-banner');
  const bannerText = document.getElementById('enquiry-context-text');
  const typeSelect = document.getElementById('field-type');
  const receipt = document.getElementById('enquiry-receipt');
  const form = document.getElementById('student-enquiry-form');

  if (receipt && form && !receipt.hidden) {
    receipt.hidden = true;
    form.hidden = false;
  }

  if (banner && bannerText && state.enquiryContext) {
    bannerText.textContent = `Selected interest: ${state.enquiryContext}`;
    banner.hidden = false;
  }

  if (typeSelect && enquiryType) {
    const match = Array.from(typeSelect.options).find((o) => o.value === enquiryType);
    if (match) typeSelect.value = enquiryType;
  }

  const section = document.getElementById('enquire');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }

  const nameInput = document.getElementById('field-name');
  if (nameInput) {
    window.setTimeout(() => nameInput.focus({ preventScroll: true }), 420);
  }
}

function initEnquiryForm() {
  const form = document.getElementById('student-enquiry-form');
  const clearBannerBtn = document.getElementById('clear-context-btn');
  const banner = document.getElementById('enquiry-context-banner');
  const receipt = document.getElementById('enquiry-receipt');
  const receiptList = document.getElementById('receipt-summary');
  const resetBtn = document.getElementById('receipt-reset-btn');

  if (!form || !receipt || !receiptList) return;

  if (clearBannerBtn && banner) {
    clearBannerBtn.addEventListener('click', () => {
      state.enquiryContext = '';
      banner.hidden = true;
    });
  }

  const fields = {
    name: document.getElementById('field-name'),
    email: document.getElementById('field-email'),
    phone: document.getElementById('field-phone'),
    degree: document.getElementById('field-degree'),
    type: document.getElementById('field-type'),
    note: document.getElementById('field-note')
  };

  const setFieldError = (inputEl, message) => {
    const errEl = document.getElementById(`${inputEl.id}-error`);
    if (message) {
      inputEl.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = message;
    } else {
      inputEl.removeAttribute('aria-invalid');
      if (errEl) errEl.textContent = '';
    }
  };

  Object.values(fields).forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => setFieldError(input, ''));
    input.addEventListener('change', () => setFieldError(input, ''));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstInvalid = null;

    const nameVal = fields.name.value.trim();
    const emailVal = fields.email.value.trim();
    const phoneVal = fields.phone.value.trim();
    const degreeVal = fields.degree.value.trim();
    const typeVal = fields.type.value;
    const noteVal = fields.note.value.trim();

    if (nameVal.length < 2) {
      setFieldError(fields.name, 'Please enter your name.');
      firstInvalid = firstInvalid || fields.name;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      setFieldError(fields.email, 'Please enter a valid email address.');
      firstInvalid = firstInvalid || fields.email;
    }

    const digits = phoneVal.replace(/\D/g, '');
    if (digits.length < 8) {
      setFieldError(fields.phone, 'Please share a valid phone or WhatsApp number.');
      firstInvalid = firstInvalid || fields.phone;
    }

    if (degreeVal.length < 2) {
      setFieldError(fields.degree, 'Share your degree and branch (e.g., B.Tech CSE, MCA).');
      firstInvalid = firstInvalid || fields.degree;
    }

    if (!typeVal) {
      setFieldError(fields.type, 'Please choose what you are looking for.');
      firstInvalid = firstInvalid || fields.type;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const rows = [
      ['Student', nameVal],
      ['Contact', `${emailVal} · ${phoneVal}`],
      ['Degree / Branch', degreeVal],
      ['Looking For', typeVal]
    ];

    if (state.enquiryContext) {
      rows.push(['Selected Item', state.enquiryContext]);
    }

    if (noteVal) {
      rows.push(['Note', noteVal]);
    }

    receiptList.innerHTML = rows.map(([k, v]) => `
      <div class="receipt-row">
        <dt>${escapeHtml(k)}</dt>
        <dd>${escapeHtml(v)}</dd>
      </div>
    `).join('');

    form.hidden = true;
    receipt.hidden = false;
    receipt.focus();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      state.enquiryContext = '';
      if (banner) banner.hidden = true;
      receipt.hidden = true;
      form.hidden = false;
      fields.name.focus();
    });
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
