/* ==========================================================================
   SYFA — Velvet Stage Interactive Studio Engine
   Zero external dependencies · Accessible · Reduced-Motion Aware
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   Bespoke Museum-Grade Sculptural SVG Artworks
   -------------------------------------------------------------------------- */
const SVG_ARTWORKS = {
  aetherVision: `
    <svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sculptural optical vision lens and cobalt scanning arc artwork">
      <defs>
        <radialGradient id="av-bg" cx="54%" cy="48%" r="65%">
          <stop offset="0%" stop-color="#172347"/>
          <stop offset="52%" stop-color="#0D101B"/>
          <stop offset="100%" stop-color="#07080C"/>
        </radialGradient>
        <linearGradient id="av-ring" x1="180" y1="70" x2="620" y2="430" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38D9F5"/>
          <stop offset="48%" stop-color="#2B4EFF"/>
          <stop offset="100%" stop-color="#38D9F5" stop-opacity="0.15"/>
        </linearGradient>
        <radialGradient id="av-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38D9F5" stop-opacity="0.85"/>
          <stop offset="42%" stop-color="#2B4EFF" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#0A0B0F" stop-opacity="0"/>
        </radialGradient>
        <filter id="av-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14"/>
        </filter>
      </defs>
      <rect width="800" height="500" fill="url(#av-bg)"/>
      <!-- Subtle architectural horizon & cross-grid -->
      <g stroke="#F4F6FA" stroke-opacity="0.06" stroke-width="1">
        <line x1="0" y1="125" x2="800" y2="125"/>
        <line x1="0" y1="250" x2="800" y2="250"/>
        <line x1="0" y1="375" x2="800" y2="375"/>
        <line x1="200" y1="0" x2="200" y2="500"/>
        <line x1="400" y1="0" x2="400" y2="500"/>
        <line x1="600" y1="0" x2="600" y2="500"/>
      </g>
      <!-- Volumetric ambient light -->
      <circle cx="430" cy="248" r="175" fill="url(#av-core)" filter="url(#av-blur)"/>
      <!-- Sweeping sculpted optical rings -->
      <ellipse cx="430" cy="248" rx="235" ry="96" transform="rotate(-18 430 248)" stroke="url(#av-ring)" stroke-width="2.2"/>
      <ellipse cx="430" cy="248" rx="188" ry="188" stroke="#F4F6FA" stroke-opacity="0.14" stroke-width="1.2" stroke-dasharray="6 10"/>
      <circle cx="430" cy="248" r="136" stroke="url(#av-ring)" stroke-width="3.2"/>
      <circle cx="430" cy="248" r="92" fill="#0B0E19" fill-opacity="0.72" stroke="#38D9F5" stroke-opacity="0.55" stroke-width="1.5"/>
      <circle cx="430" cy="248" r="46" fill="#2B4EFF" fill-opacity="0.28" stroke="#7BE6FA" stroke-width="1.8"/>
      <circle cx="430" cy="248" r="14" fill="#38D9F5"/>
      <!-- Precision detection framing arcs -->
      <path d="M266 150 L266 112 L304 112" stroke="#38D9F5" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M594 150 L594 112 L556 112" stroke="#38D9F5" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M266 346 L266 384 L304 384" stroke="#38D9F5" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M594 346 L594 384 L556 384" stroke="#38D9F5" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Spatial rays & telemetry anchors -->
      <line x1="120" y1="364" x2="388" y2="262" stroke="#38D9F5" stroke-opacity="0.45" stroke-width="1.2"/>
      <line x1="680" y1="142" x2="472" y2="234" stroke="#2B4EFF" stroke-opacity="0.65" stroke-width="1.4"/>
      <circle cx="120" cy="364" r="5" fill="#38D9F5"/>
      <circle cx="680" cy="142" r="5" fill="#5372FF"/>
      <circle cx="566" cy="296" r="4" fill="#F4F6FA" fill-opacity="0.8"/>
    </svg>
  `,

  vaultTrace: `
    <svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Crystalline obsidian prism shield with luminous cyan interference waves">
      <defs>
        <linearGradient id="vt-bg" x1="0" y1="0" x2="800" y2="500" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#090B12"/>
          <stop offset="55%" stop-color="#111626"/>
          <stop offset="100%" stop-color="#07090F"/>
        </linearGradient>
        <linearGradient id="vt-prism-a" x1="400" y1="78" x2="540" y2="395" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38D9F5" stop-opacity="0.34"/>
          <stop offset="50%" stop-color="#2B4EFF" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#0A0B0F" stop-opacity="0.88"/>
        </linearGradient>
        <linearGradient id="vt-prism-b" x1="255" y1="145" x2="420" y2="410" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F4F6FA" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#121829" stop-opacity="0.85"/>
        </linearGradient>
        <linearGradient id="vt-wave" x1="60" y1="250" x2="740" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#2B4EFF" stop-opacity="0"/>
          <stop offset="28%" stop-color="#2B4EFF"/>
          <stop offset="52%" stop-color="#38D9F5"/>
          <stop offset="76%" stop-color="#2B4EFF"/>
          <stop offset="100%" stop-color="#38D9F5" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#vt-bg)"/>
      <!-- Harmonic anomaly waveform ribbons -->
      <path d="M40 278 C150 278 190 194 285 246 C365 290 420 156 515 232 C595 296 660 220 760 220" stroke="url(#vt-wave)" stroke-width="2.6"/>
      <path d="M40 302 C160 302 215 224 300 268 C382 312 435 186 525 258 C610 326 675 248 760 248" stroke="url(#vt-wave)" stroke-opacity="0.55" stroke-width="1.6"/>
      <path d="M40 250 C145 250 185 166 278 220 C355 264 415 128 505 204 C585 270 655 196 760 196" stroke="#F4F6FA" stroke-opacity="0.12" stroke-width="1.1"/>
      <!-- Sculpted hexagonal obsidian shield prism -->
      <polygon points="400,76 534,154 534,312 400,418 266,312 266,154" fill="url(#vt-prism-a)" stroke="#38D9F5" stroke-opacity="0.6" stroke-width="1.6"/>
      <polygon points="400,76 400,418 266,312 266,154" fill="url(#vt-prism-b)"/>
      <polygon points="400,126 488,178 488,288 400,362 312,288 312,178" fill="#0B0E18" fill-opacity="0.72" stroke="#2B4EFF" stroke-width="2"/>
      <!-- Inner core lock geometry -->
      <line x1="400" y1="76" x2="400" y2="418" stroke="#38D9F5" stroke-opacity="0.35" stroke-width="1.2"/>
      <circle cx="400" cy="236" r="42" stroke="#38D9F5" stroke-width="2" stroke-dasharray="5 7"/>
      <circle cx="400" cy="236" r="16" fill="#2B4EFF" stroke="#7BE6FA" stroke-width="2"/>
      <!-- Orbital perimeter nodes -->
      <circle cx="266" cy="154" r="5" fill="#38D9F5"/>
      <circle cx="534" cy="154" r="5" fill="#5372FF"/>
      <circle cx="534" cy="312" r="5" fill="#38D9F5"/>
      <circle cx="266" cy="312" r="5" fill="#5372FF"/>
      <circle cx="400" cy="76" r="6" fill="#F4F6FA"/>
    </svg>
  `,

  veridianMesh: `
    <svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sculptural topographic telemetry contours with glowing orbital sensor nodes">
      <defs>
        <linearGradient id="vm-bg" x1="80" y1="40" x2="720" y2="460" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0C111D"/>
          <stop offset="55%" stop-color="#111A2E"/>
          <stop offset="100%" stop-color="#090B11"/>
        </linearGradient>
        <linearGradient id="vm-contour" x1="100" y1="100" x2="700" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38D9F5"/>
          <stop offset="55%" stop-color="#2B4EFF"/>
          <stop offset="100%" stop-color="#7BE6FA"/>
        </linearGradient>
        <radialGradient id="vm-glow" cx="50%" cy="54%" r="44%">
          <stop offset="0%" stop-color="#38D9F5" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#0A0B0F" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="500" fill="url(#vm-bg)"/>
      <ellipse cx="400" cy="272" rx="290" ry="150" fill="url(#vm-glow)"/>
      <!-- Layered sculptural topographic ribbons -->
      <path d="M74 344 C180 286 270 398 394 316 C512 238 614 338 730 256" stroke="url(#vm-contour)" stroke-opacity="0.24" stroke-width="1.5"/>
      <path d="M96 314 C198 254 282 362 400 284 C514 208 612 302 710 226" stroke="url(#vm-contour)" stroke-opacity="0.38" stroke-width="1.8"/>
      <path d="M122 284 C218 224 298 326 406 252 C516 178 608 266 690 198" stroke="url(#vm-contour)" stroke-opacity="0.58" stroke-width="2.1"/>
      <path d="M152 252 C240 194 314 288 412 218 C516 146 602 228 666 170" stroke="url(#vm-contour)" stroke-opacity="0.82" stroke-width="2.4"/>
      <path d="M188 218 C264 166 332 248 418 184 C512 118 588 188 638 142" stroke="#7BE6FA" stroke-width="2.2"/>
      <!-- Floating telemetry beacon verticals -->
      <g stroke="#F4F6FA" stroke-opacity="0.32" stroke-width="1.2">
        <line x1="258" y1="262" x2="258" y2="144"/>
        <line x1="414" y1="218" x2="414" y2="96"/>
        <line x1="572" y1="226" x2="572" y2="122"/>
      </g>
      <!-- Beacon nodes -->
      <circle cx="258" cy="144" r="14" fill="#2B4EFF" fill-opacity="0.28" stroke="#38D9F5" stroke-width="1.8"/>
      <circle cx="258" cy="144" r="4.5" fill="#38D9F5"/>
      <circle cx="414" cy="96" r="18" fill="#38D9F5" fill-opacity="0.2" stroke="#7BE6FA" stroke-width="2"/>
      <circle cx="414" cy="96" r="5.5" fill="#F4F6FA"/>
      <circle cx="572" cy="122" r="13" fill="#2B4EFF" fill-opacity="0.3" stroke="#5372FF" stroke-width="1.8"/>
      <circle cx="572" cy="122" r="4.5" fill="#7BE6FA"/>
      <!-- Mesh links connecting beacons -->
      <path d="M272 139 L396 101 L559 120" stroke="#38D9F5" stroke-opacity="0.52" stroke-width="1.4" stroke-dasharray="4 6"/>
    </svg>
  `,

  coursePython: `
    <svg viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Python and Django layered API architecture illustration">
      <rect width="640" height="360" fill="#0E111B"/>
      <g stroke="#F4F6FA" stroke-opacity="0.06">
        <line x1="0" y1="90" x2="640" y2="90"/><line x1="0" y1="180" x2="640" y2="180"/><line x1="0" y1="270" x2="640" y2="270"/>
        <line x1="160" y1="0" x2="160" y2="360"/><line x1="320" y1="0" x2="320" y2="360"/><line x1="480" y1="0" x2="480" y2="360"/>
      </g>
      <rect x="74" y="114" width="134" height="132" rx="18" fill="#161C2E" stroke="#2B4EFF" stroke-width="1.8"/>
      <rect x="253" y="84" width="134" height="192" rx="18" fill="#18223C" stroke="#38D9F5" stroke-width="2"/>
      <rect x="432" y="114" width="134" height="132" rx="18" fill="#161C2E" stroke="#5372FF" stroke-width="1.8"/>
      <path d="M208 180 H253 M387 180 H432" stroke="#38D9F5" stroke-width="2.2"/>
      <circle cx="141" cy="164" r="22" fill="#2B4EFF" fill-opacity="0.28" stroke="#38D9F5" stroke-width="1.6"/>
      <rect x="282" y="126" width="76" height="12" rx="6" fill="#38D9F5" fill-opacity="0.85"/>
      <rect x="282" y="152" width="54" height="10" rx="5" fill="#F4F6FA" fill-opacity="0.28"/>
      <rect x="282" y="176" width="76" height="10" rx="5" fill="#2B4EFF"/>
      <rect x="282" y="200" width="64" height="10" rx="5" fill="#F4F6FA" fill-opacity="0.22"/>
      <ellipse cx="499" cy="156" rx="34" ry="12" stroke="#38D9F5" stroke-width="1.6"/>
      <path d="M465 156 V202 C465 209 480 214 499 214 C518 214 533 209 533 202 V156" stroke="#38D9F5" stroke-width="1.6"/>
    </svg>
  `,

  courseJava: `
    <svg viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Java Full-Stack Spring Boot microservices node schematic">
      <rect width="640" height="360" fill="#0E111B"/>
      <circle cx="320" cy="180" r="118" stroke="#2B4EFF" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="6 8"/>
      <circle cx="320" cy="180" r="62" fill="#17203A" stroke="#38D9F5" stroke-width="2.2"/>
      <circle cx="320" cy="180" r="18" fill="#38D9F5"/>
      <g fill="#151B2C" stroke="#5372FF" stroke-width="1.8">
        <rect x="108" y="66" width="112" height="58" rx="14"/>
        <rect x="420" y="66" width="112" height="58" rx="14"/>
        <rect x="108" y="236" width="112" height="58" rx="14"/>
        <rect x="420" y="236" width="112" height="58" rx="14"/>
      </g>
      <path d="M220 112 L274 146 M420 112 L366 146 M220 248 L274 214 M420 248 L366 214" stroke="#38D9F5" stroke-width="1.8"/>
    </svg>
  `,

  courseMern: `
    <svg viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MERN Stack reactive component orbits and document store artwork">
      <rect width="640" height="360" fill="#0E111B"/>
      <ellipse cx="320" cy="180" rx="176" ry="66" transform="rotate(-24 320 180)" stroke="#38D9F5" stroke-width="2"/>
      <ellipse cx="320" cy="180" rx="176" ry="66" transform="rotate(24 320 180)" stroke="#2B4EFF" stroke-width="2"/>
      <ellipse cx="320" cy="180" rx="176" ry="66" stroke="#F4F6FA" stroke-opacity="0.22" stroke-width="1.4"/>
      <circle cx="320" cy="180" r="30" fill="#2B4EFF" stroke="#7BE6FA" stroke-width="2"/>
      <circle cx="176" cy="144" r="9" fill="#38D9F5"/>
      <circle cx="464" cy="216" r="9" fill="#38D9F5"/>
      <circle cx="458" cy="128" r="7" fill="#F4F6FA"/>
    </svg>
  `,

  courseAI: `
    <svg viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Applied AI neural inference layers and tensor pipeline artwork">
      <rect width="640" height="360" fill="#0E111B"/>
      <g stroke="#2B4EFF" stroke-opacity="0.55" stroke-width="1.5">
        <line x1="150" y1="100" x2="320" y2="84"/><line x1="150" y1="100" x2="320" y2="180"/><line x1="150" y1="100" x2="320" y2="276"/>
        <line x1="150" y1="180" x2="320" y2="84"/><line x1="150" y1="180" x2="320" y2="180"/><line x1="150" y1="180" x2="320" y2="276"/>
        <line x1="150" y1="260" x2="320" y2="84"/><line x1="150" y1="260" x2="320" y2="180"/><line x1="150" y1="260" x2="320" y2="276"/>
        <line x1="320" y1="84" x2="490" y2="132"/><line x1="320" y1="180" x2="490" y2="132"/><line x1="320" y1="276" x2="490" y2="132"/>
        <line x1="320" y1="84" x2="490" y2="228"/><line x1="320" y1="180" x2="490" y2="228"/><line x1="320" y1="276" x2="490" y2="228"/>
      </g>
      <g fill="#141A2C" stroke="#38D9F5" stroke-width="2">
        <circle cx="150" cy="100" r="16"/><circle cx="150" cy="180" r="16"/><circle cx="150" cy="260" r="16"/>
        <circle cx="320" cy="84" r="18"/><circle cx="320" cy="180" r="22" fill="#2B4EFF"/><circle cx="320" cy="276" r="18"/>
        <circle cx="490" cy="132" r="18"/><circle cx="490" cy="228" r="18"/>
      </g>
    </svg>
  `,

  courseCyber: `
    <svg viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cybersecurity defense perimeter and packet inspection radar artwork">
      <rect width="640" height="360" fill="#0E111B"/>
      <circle cx="320" cy="180" r="130" stroke="#38D9F5" stroke-opacity="0.22" stroke-width="1.5"/>
      <circle cx="320" cy="180" r="88" stroke="#2B4EFF" stroke-opacity="0.6" stroke-width="1.8"/>
      <circle cx="320" cy="180" r="46" fill="#17203A" stroke="#38D9F5" stroke-width="2"/>
      <path d="M320 50 V310 M190 180 H450" stroke="#F4F6FA" stroke-opacity="0.12" stroke-width="1.2"/>
      <path d="M320 180 L414 106 A130 130 0 0 1 448 180 Z" fill="#38D9F5" fill-opacity="0.18"/>
      <circle cx="394" cy="132" r="6" fill="#38D9F5"/>
      <circle cx="256" cy="218" r="5" fill="#5372FF"/>
      <circle cx="320" cy="180" r="8" fill="#F4F6FA"/>
    </svg>
  `,

  courseCloud: `
    <svg viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cloud and DevOps automated container deployment pipeline artwork">
      <rect width="640" height="360" fill="#0E111B"/>
      <path d="M92 222 L214 138 L336 212 L458 124 L548 176" stroke="#38D9F5" stroke-width="2.4"/>
      <path d="M92 246 L214 162 L336 236 L458 148 L548 200" stroke="#2B4EFF" stroke-opacity="0.55" stroke-width="1.8"/>
      <g fill="#161D31" stroke="#38D9F5" stroke-width="1.8">
        <rect x="74" y="204" width="36" height="36" rx="10"/>
        <rect x="196" y="120" width="36" height="36" rx="10"/>
        <rect x="318" y="194" width="36" height="36" rx="10"/>
        <rect x="440" y="106" width="36" height="36" rx="10" fill="#2B4EFF"/>
        <rect x="530" y="158" width="36" height="36" rx="10"/>
      </g>
    </svg>
  `
};

/* --------------------------------------------------------------------------
   Studio Data — Representative Student Projects (6 Curated Works)
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: 'aether-vision',
    index: '01',
    title: 'Aether Vision',
    domain: 'AI & Vision',
    edition: 'Final-Year Capstone',
    hook: 'Real-time road surface anomaly and safety perception running on edge video streams.',
    artType: 'svg',
    artSvg: SVG_ARTWORKS.aetherVision,
    story:
      'Municipal maintenance teams often discover hazardous potholes and damaged signage weeks after citizens report them. Aether Vision lets students build a live computer-vision perception pipeline that detects road anomalies from dashcam frames, tags GPS coordinates, and visualizes priority severity maps.',
    liveDemo:
      'At the final jury, students run live inference on recorded city footage, adjust confidence thresholds in real time, and trace how detected frames sync to the severity map.',
    architecture: [
      { stage: 'Capture', detail: 'Video frame ingestion & preprocessing pipeline with OpenCV & FPS throttling.' },
      { stage: 'Inference', detail: 'Custom fine-tuned object detection model served via FastAPI with bounding-box telemetry.' },
      { stage: 'Storage', detail: 'PostgreSQL + GeoJSON event log storing timestamps, confidence scores, and frame snapshots.' },
      { stage: 'Interface', detail: 'Interactive React map workbench allowing reviewers to inspect and filter anomalies.' }
    ],
    stack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'React', 'PostgreSQL'],
    reviews: [
      { code: 'R0', title: 'Zeroth Review · Synopsis & Feasibility', desc: 'Problem statement refinement, dataset curation plan, hardware requirements, and academic SRS sign-off.' },
      { code: 'R1', title: 'First Review · Baseline Model & Wireframes', desc: 'Data annotation pipeline, initial model training metrics, and dashboard architecture walkthrough.' },
      { code: 'R2', title: 'Second Review · Live API & Map Integration', desc: 'End-to-end streaming inference connected to backend storage and live visual map verification.' },
      { code: 'R3', title: 'Final Viva · Deployment & Defense', desc: 'Confusion matrix analysis, edge-case testing, clean project report, and mock panel viva rehearsal.' }
    ]
  },
  {
    id: 'pulse-grid',
    index: '02',
    title: 'PulseGrid',
    domain: 'IoT & Cloud',
    edition: 'Final-Year Capstone',
    hook: 'Modular micro-sensor telemetry mesh monitoring campus lab power and thermal health.',
    artType: 'img',
    artSrc: '../assets/art-tactile-hardware.jpg',
    artAlt: 'Modular brushed aluminum hardware sensor blocks connected with braided telemetry cables',
    story:
      'Computer labs and server closets waste significant energy and suffer silent thermal spikes overnight. PulseGrid pairs compact hardware sensor nodes with an MQTT cloud broker so students engineer both the embedded telemetry loop and the real-time threshold alert dashboard.',
    liveDemo:
      'During final evaluation, students trigger live sensor changes (or simulated hardware streams) and show millisecond telemetry updates, anomaly alerts, and historical load curves.',
    architecture: [
      { stage: 'Edge Node', detail: 'ESP32 / Python edge simulator sampling temperature, current draw, and ambient state.' },
      { stage: 'Broker', detail: 'Lightweight MQTT publish-subscribe broker routing structured JSON payloads cleanly.' },
      { stage: 'Time-Series', detail: 'Node.js ingestion worker persisting rolling telemetry intervals and alert rules.' },
      { stage: 'Console', detail: 'Responsive web client displaying live room health, threshold controls, and CSV exports.' }
    ],
    stack: ['ESP32 / C++', 'MQTT', 'Node.js', 'InfluxDB', 'React', 'Docker'],
    reviews: [
      { code: 'R0', title: 'Zeroth Review · Hardware & Cloud Scope', desc: 'Sensor selection, safe low-voltage prototype boundaries, and broker topology diagram.' },
      { code: 'R1', title: 'First Review · Live Packet Flow', desc: 'Working MQTT message ingestion from a test node into local time-series persistence.' },
      { code: 'R2', title: 'Second Review · Thresholds & Web UI', desc: 'Real-time charts, room-wise alert rules, and graceful handling of offline sensor reconnects.' },
      { code: 'R3', title: 'Final Viva · Live Hardware Demo', desc: 'Full physical or simulated sensor walkthrough, latency explanation, and final documentation.' }
    ]
  },
  {
    id: 'vault-trace',
    index: '03',
    title: 'VaultTrace',
    domain: 'Cybersecurity',
    edition: 'Final-Year Capstone',
    hook: 'Behavioral API threat radar catching credential stuffing and token replay anomalies.',
    artType: 'svg',
    artSvg: SVG_ARTWORKS.vaultTrace,
    story:
      'Traditional rate limiters miss slow, distributed abuse against student portals and modern REST APIs. VaultTrace teaches students how to build an ethical defensive middleware layer that fingerprints request patterns, scores anomalous sessions, and alerts administrators before accounts are compromised.',
    liveDemo:
      'Students execute controlled ethical stress tests in a sandboxed demo app, watching VaultTrace score suspicious payloads, quarantine test tokens, and render an incident timeline.',
    architecture: [
      { stage: 'Proxy Layer', detail: 'Express / Reverse-proxy telemetry middleware capturing sanitized headers and timing cadence.' },
      { stage: 'Scoring', detail: 'Python anomaly detector combining sliding-window heuristics with isolation-forest scoring.' },
      { stage: 'Response', detail: 'Redis token-revocation store enabling instant challenge or cooldown policies.' },
      { stage: 'Audit View', detail: 'Clean incident review screen highlighting rule triggers and false-positive tuning.' }
    ],
    stack: ['Python', 'Node.js', 'Redis', 'Scikit-learn', 'PostgreSQL', 'Docker'],
    reviews: [
      { code: 'R0', title: 'Zeroth Review · Threat Model & Ethics', desc: 'Defining defensive scope, OWASP API top-10 attack classes, and safe sandbox testing rules.' },
      { code: 'R1', title: 'First Review · Telemetry Collector', desc: 'Sanitized request logging middleware and synthetic normal vs. abusive traffic generator.' },
      { code: 'R2', title: 'Second Review · Anomaly Engine & Alerts', desc: 'Live scoring pipeline, Redis cooldown enforcement, and incident timeline interface.' },
      { code: 'R3', title: 'Final Viva · Live Ethical Simulation', desc: 'Controlled attack replay demonstration, false-positive evaluation, and security architecture defense.' }
    ]
  },
  {
    id: 'kinetix-core',
    index: '04',
    title: 'Kinetix Core',
    domain: 'Full-Stack',
    edition: 'Final-Year Capstone',
    hook: 'Event-driven campus resource booking and lab queue engine with zero double-bookings.',
    artType: 'img',
    artSrc: '../assets/art-isometric-system.jpg',
    artAlt: 'Architectural isometric software stack diagram with crisp layered server nodes',
    story:
      'Shared college equipment, auditoriums, and counseling slots often break down into conflicting spreadsheets. Kinetix Core guides students through real production full-stack engineering: transactional locking, role-based approvals, live WebSocket slot updates, and audit trails.',
    liveDemo:
      'Students open two browser sessions side by side to prove atomic conflict prevention, live queue movement, and clean role permissions across student and faculty views.',
    architecture: [
      { stage: 'Client', detail: 'TypeScript + React interface with optimistic slot selection and live WebSocket sync.' },
      { stage: 'API Core', detail: 'Spring Boot or Express REST API with JWT authentication and granular role guards.' },
      { stage: 'Data Layer', detail: 'PostgreSQL relational schema using row-level transactions to prevent double-booking.' },
      { stage: 'Delivery', detail: 'Containerized deployment setup with automated seed data and API test suite.' }
    ],
    stack: ['TypeScript', 'React', 'Node.js / Spring Boot', 'PostgreSQL', 'WebSockets', 'Docker'],
    reviews: [
      { code: 'R0', title: 'Zeroth Review · Domain & ER Design', desc: 'User roles, conflict scenarios, normalized entity-relationship diagram, and milestone plan.' },
      { code: 'R1', title: 'First Review · Auth & Core Schema', desc: 'Working database migrations, role-based login, and validated REST endpoints.' },
      { code: 'R2', title: 'Second Review · Live Concurrency & UI', desc: 'Real-time booking matrix, conflict handling under simultaneous clicks, and approval workflows.' },
      { code: 'R3', title: 'Final Viva · End-to-End Walkthrough', desc: 'Live multi-user demonstration, query optimization walkthrough, and complete documentation.' }
    ]
  },
  {
    id: 'luminary-med',
    index: '05',
    title: 'Luminary Med',
    domain: 'AI & Vision',
    edition: 'Final-Year Capstone',
    hook: 'Explainable retinal scan triage studio highlighting visual regions behind every model score.',
    artType: 'img',
    artSrc: '../assets/art-glass-sculpture.jpg',
    artAlt: 'Studio-lit glass and brass orbital optical sculpture inside an obsidian gallery',
    story:
      'Clinical reviewers never trust a black-box classification number alone. Luminary Med helps students build an academic decision-support prototype using public medical datasets—pairing convolutional classification with Grad-CAM visual heatmaps so every prediction stays interpretable.',
    liveDemo:
      'Reviewers upload a sample scan from a public validation set and inspect side-by-side confidence breakdown, Grad-CAM attention overlay, and structured PDF triage summary.',
    architecture: [
      { stage: 'Preprocess', detail: 'Image normalization, contrast enhancement, and augmentation pipeline for public datasets.' },
      { stage: 'Vision Core', detail: 'Transfer-learned CNN backbone paired with Grad-CAM heatmap generation.' },
      { stage: 'Service', detail: 'Python Flask/FastAPI backend managing inference queues and structured clinical disclaimers.' },
      { stage: 'Viewer', detail: 'Clean side-by-side comparison studio built for clarity during academic jury review.' }
    ],
    stack: ['Python', 'TensorFlow / PyTorch', 'Grad-CAM', 'FastAPI', 'React', 'SQLite'],
    reviews: [
      { code: 'R0', title: 'Zeroth Review · Dataset & Clinical Framing', desc: 'Selecting open-access benchmark datasets, evaluation metrics, and clear non-diagnostic disclaimers.' },
      { code: 'R1', title: 'First Review · Training & Validation Curves', desc: 'Class-imbalance handling, baseline transfer learning accuracy, and ROC-AUC reporting.' },
      { code: 'R2', title: 'Second Review · Grad-CAM Visual Studio', desc: 'Overlaying explainability heatmaps in the web UI with clean scan upload and report export.' },
      { code: 'R3', title: 'Final Viva · Metric & Architecture Defense', desc: 'Live inference walkthrough, error-case transparency, and thorough academic dissertation support.' }
    ]
  },
  {
    id: 'veridian-mesh',
    index: '06',
    title: 'Veridian Mesh',
    domain: 'IoT & Cloud',
    edition: 'Final-Year Capstone',
    hook: 'Smart micro-climate digital twin orchestrating soil moisture telemetry and irrigation rules.',
    artType: 'svg',
    artSvg: SVG_ARTWORKS.veridianMesh,
    story:
      'Over-irrigation wastes groundwater while delayed response stresses crops during heatwaves. Veridian Mesh lets students combine field moisture telemetry, local weather APIs, and automated cloud scheduling into a clean digital-twin monitoring studio.',
    liveDemo:
      'Students demonstrate live zone telemetry, simulate a dry-soil event, and show how the cloud rule engine schedules an irrigation cycle while logging water-saving decisions.',
    architecture: [
      { stage: 'Zones', detail: 'Simulated or Arduino/ESP field nodes streaming soil moisture and ambient humidity.' },
      { stage: 'Weather Sync', detail: 'Scheduled cloud job combining field readings with rain-forecast API checks.' },
      { stage: 'Rule Engine', detail: 'Python / Django backend computing safe watering windows with manual override logs.' },
      { stage: 'Twin UI', detail: 'Zone-based visual map displaying moisture trends, valve state, and cycle history.' }
    ],
    stack: ['Python', 'Django', 'MQTT / REST', 'PostgreSQL', 'React', 'Cloud Deploy'],
    reviews: [
      { code: 'R0', title: 'Zeroth Review · Field Architecture', desc: 'Zone topology, decision-rule matrix, and sensor/simulation testbed planning.' },
      { code: 'R1', title: 'First Review · Telemetry & Weather Sync', desc: 'Live ingestion endpoint paired with external forecast parsing and database logging.' },
      { code: 'R2', title: 'Second Review · Digital Twin Dashboard', desc: 'Interactive zone status view, automated rule triggers, and manual override safeguards.' },
      { code: 'R3', title: 'Final Viva · Scenario Defense', desc: 'Live dry-zone and rain-delay test demonstrations with complete architecture documentation.' }
    ]
  }
];

/* --------------------------------------------------------------------------
   Studio Data — Practical Technical Courses (6 Interactive Tracks)
   -------------------------------------------------------------------------- */
const COURSES = [
  {
    id: 'python-django',
    index: '01',
    title: 'Python & Django',
    tagline: 'Clean backend systems, REST APIs & production web apps.',
    artSvg: SVG_ARTWORKS.coursePython,
    kicker: 'What You Build · Backend & Full-Stack Web',
    summary:
      'Move from Python fundamentals straight into clean relational modeling, authentication, Django REST Framework APIs, and deployed web applications reviewed line by line.',
    tools: ['Python 3', 'Django', 'DRF', 'PostgreSQL', 'Git & GitHub', 'Cloud Deploy'],
    builds: [
      'Role-based Academic Resource Portal with relational PostgreSQL schema',
      'Token-authenticated REST API service with automated unit tests',
      'Deployed capstone web app with clean documentation & environment config'
    ],
    audience: 'Ideal for 2nd–4th year CS/IT students & backend beginners'
  },
  {
    id: 'java-fullstack',
    index: '02',
    title: 'Java Full-Stack',
    tagline: 'Spring Boot microservices, SQL mastery & modern frontends.',
    artSvg: SVG_ARTWORKS.courseJava,
    kicker: 'What You Build · Enterprise Engineering',
    summary:
      'Master object-oriented design in modern Java, build layered Spring Boot REST services with JPA/Hibernate, and connect them to responsive React frontends.',
    tools: ['Core Java', 'Spring Boot', 'Spring Security', 'PostgreSQL / MySQL', 'React', 'Maven'],
    builds: [
      'Layered Spring Boot API with JWT auth, validation & exception handling',
      'Multi-role Campus Workflow Tracker backed by relational transactions',
      'Containerized full-stack project structured for technical interviews'
    ],
    audience: 'Ideal for students targeting enterprise & product roles'
  },
  {
    id: 'mern-stack',
    index: '03',
    title: 'MERN Stack',
    tagline: 'Interactive React interfaces & Node.js + MongoDB backends.',
    artSvg: SVG_ARTWORKS.courseMern,
    kicker: 'What You Build · Modern JavaScript Systems',
    summary:
      'Build end-to-end JavaScript applications—learning modern React architecture, Express API design, MongoDB aggregation pipelines, and clean state management.',
    tools: ['JavaScript ES2024', 'React', 'Node.js', 'Express', 'MongoDB', 'REST & WebSockets'],
    builds: [
      'Real-time Collaborative Task & Sprint Board with live socket sync',
      'Full-stack Commerce or Event Platform with secure auth & file uploads',
      'Accessible component library & deployed portfolio showcase'
    ],
    audience: 'Ideal for builders who love visual UI + full-stack speed'
  },
  {
    id: 'applied-ai',
    index: '04',
    title: 'Applied AI & Data Science',
    tagline: 'Machine learning pipelines, computer vision & model serving.',
    artSvg: SVG_ARTWORKS.courseAI,
    kicker: 'What You Build · Practical ML Engineering',
    summary:
      'Go beyond static notebooks. Learn data cleaning, feature engineering, classical ML, PyTorch vision fundamentals, and how to wrap trained models inside real web APIs.',
    tools: ['Python', 'Pandas & NumPy', 'Scikit-learn', 'PyTorch', 'OpenCV', 'FastAPI'],
    builds: [
      'End-to-end Tabular Prediction Pipeline with clean evaluation metrics',
      'Computer Vision Classifier with explainable visual inspection UI',
      'Live FastAPI inference service ready to integrate into student capstones'
    ],
    audience: 'Ideal for AI/DS specializations & research-driven capstones'
  },
  {
    id: 'cybersecurity-labs',
    index: '05',
    title: 'Cybersecurity Labs',
    tagline: 'Ethical app security, network defense & threat investigation.',
    artSvg: SVG_ARTWORKS.courseCyber,
    kicker: 'What You Build · Defensive Security Practice',
    summary:
      'Explore how modern web applications fail—and how engineers harden them. Practice packet analysis, OWASP vulnerability remediation, and defensive telemetry in safe labs.',
    tools: ['Linux Basics', 'Wireshark', 'OWASP Top 10', 'Python Scripting', 'Auth Hardening', 'Log Analysis'],
    builds: [
      'Hardened Web App Audit transforming vulnerable endpoints into secure code',
      'Python Network & Log Anomaly Inspector for suspicious login patterns',
      'Structured Security Assessment Report suitable for portfolio review'
    ],
    audience: 'Ideal for security-curious CS, IT & Cyber tracks'
  },
  {
    id: 'cloud-devops',
    index: '06',
    title: 'Cloud & DevOps',
    tagline: 'Linux workflows, Docker containers & automated CI/CD.',
    artSvg: SVG_ARTWORKS.courseCloud,
    kicker: 'What You Build · Modern Shipping Infrastructure',
    summary:
      'Learn how real teams package, test, and deploy software reliably—from Linux shell fundamentals and Dockerfiles to automated GitHub Actions pipelines and cloud hosting.',
    tools: ['Linux', 'Docker', 'Docker Compose', 'GitHub Actions', 'Nginx', 'Cloud Basics'],
    builds: [
      'Multi-container Full-Stack App orchestrated cleanly via Docker Compose',
      'Automated CI/CD Pipeline running tests and builds on every push',
      'Reverse-proxied Cloud Deployment with health checks & logging'
    ],
    audience: 'Ideal for students wanting production deployment fluency'
  }
];

/* --------------------------------------------------------------------------
   Theatrical Menu Overlay Previews
   -------------------------------------------------------------------------- */
const MENU_PREVIEWS = {
  projects: {
    kicker: '01 · Featured Exhibition',
    caption: 'Explore representative student capstones engineered from zeroth review through final viva.',
    html: `<img src="../assets/art-glass-sculpture.jpg" alt="Studio glass sculpture preview for Projects"/>`
  },
  courses: {
    kicker: '02 · Practical Technical Courses',
    caption: 'Hands-on software tracks built around writing, debugging, and shipping working applications.',
    html: SVG_ARTWORKS.courseAI
  },
  internships: {
    kicker: '03 · Internships, IPT & Campus Programs',
    caption: 'Structured engineering sprints, college In-Plant Training batches, and department workshops.',
    html: `<img src="../assets/art-isometric-system.jpg" alt="Isometric engineering diagram preview for Internships"/>`
  },
  mentorship: {
    kicker: '04 · Line-by-Line Student Ownership',
    caption: 'Built with you on your laptop—so you explain every architecture choice with calm confidence.',
    html: `<img src="../assets/art-tactile-hardware.jpg" alt="Tactile modular hardware preview for Mentorship"/>`
  },
  enquire: {
    kicker: '05 · Studio Consultation',
    caption: 'Share your semester goals or project ideas and plan a clear, realistic engineering roadmap.',
    html: SVG_ARTWORKS.aetherVision
  }
};

/* --------------------------------------------------------------------------
   Application State
   -------------------------------------------------------------------------- */
const state = {
  activeDomain: 'All',
  viewMode: 'exhibition', // 'exhibition' | 'index'
  hoveredIndexId: PROJECTS[0].id,
  activeProjectId: null,
  activeSheetTab: 'brief',
  activeCourseId: COURSES[0].id,
  prefillContext: null,
  lastTriggerEl: null,
  lastSubmittedSummary: ''
};

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */
function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderProjectArtwork(project) {
  if (project.artType === 'img') {
    return `<img src="${project.artSrc}" alt="${escapeHtml(project.artAlt)}" loading="lazy" width="1408" height="768" />`;
  }
  return project.artSvg;
}

function getFilteredProjects() {
  if (state.activeDomain === 'All') {
    return PROJECTS;
  }
  return PROJECTS.filter((p) => p.domain === state.activeDomain);
}

/* --------------------------------------------------------------------------
   1. Interactive Sculptural Canvas Light-Ribbon & Particle Sheen (#stage-canvas)
   -------------------------------------------------------------------------- */
function initHeroStageCanvas() {
  const canvas = document.getElementById('stage-canvas');
  const stage = document.getElementById('hero-stage');
  if (!canvas || !stage) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let rafId = null;
  let time = 0;

  const pointer = {
    x: 0.65,
    y: 0.44,
    targetX: 0.65,
    targetY: 0.44
  };

  const particles = Array.from({ length: 28 }, (_, i) => ({
    x: (i * 0.137 + 0.08) % 1,
    y: (i * 0.219 + 0.12) % 1,
    r: 1.1 + (i % 4) * 0.65,
    speedX: (i % 2 === 0 ? 1 : -1) * (0.00018 + (i % 5) * 0.00005),
    speedY: -(0.00014 + (i % 3) * 0.00007),
    alpha: 0.24 + (i % 5) * 0.11,
    cyan: i % 3 === 0
  }));

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reducedMotionQuery.matches) {
      drawFrame(0);
    }
  }

  function drawRibbon(offsetY, amp, freq, phase, colorStart, colorEnd, lineWidth) {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, colorStart);
    grad.addColorStop(0.55, colorEnd);
    grad.addColorStop(1, 'rgba(43, 78, 255, 0)');

    ctx.beginPath();
    const steps = 48;
    const pullX = pointer.x * width;
    const pullY = pointer.y * height;

    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const x = t * width;
      const baseWave =
        Math.sin(t * Math.PI * freq + phase) * amp +
        Math.cos(t * Math.PI * (freq * 0.5) - phase * 0.7) * (amp * 0.45);
      const baseY = height * offsetY + baseWave;

      // Subtle magnetic pull toward pointer
      const dx = x - pullX;
      const dy = baseY - pullY;
      const dist = Math.hypot(dx, dy);
      const influence = Math.max(0, 1 - dist / (width * 0.42));
      const y = baseY + (pullY - baseY) * influence * 0.22;

      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }

    ctx.strokeStyle = grad;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  function drawFrame(t) {
    ctx.clearRect(0, 0, width, height);

    // Subtle pointer-tracked luminous atmospheric sheen
    const glowX = pointer.x * width;
    const glowY = pointer.y * height;
    const rad = Math.max(width, height) * 0.34;
    const sheen = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, rad);
    sheen.addColorStop(0, 'rgba(56, 217, 245, 0.13)');
    sheen.addColorStop(0.42, 'rgba(43, 78, 255, 0.08)');
    sheen.addColorStop(1, 'rgba(10, 11, 15, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);

    // Sculptural layered light-ribbons
    drawRibbon(0.38, 36, 1.8, t * 0.55, 'rgba(43, 78, 255, 0)', 'rgba(56, 217, 245, 0.42)', 1.6);
    drawRibbon(0.44, 48, 1.4, t * 0.42 + 1.2, 'rgba(56, 217, 245, 0)', 'rgba(43, 78, 255, 0.46)', 2.1);
    drawRibbon(0.51, 28, 2.2, t * 0.68 + 2.4, 'rgba(244, 246, 250, 0)', 'rgba(244, 246, 250, 0.16)', 1);

    // Floating sculptural micro-particles
    for (const p of particles) {
      const px = p.x * width;
      const py = p.y * height;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.cyan
        ? `rgba(56, 217, 245, ${p.alpha})`
        : `rgba(244, 246, 250, ${p.alpha * 0.72})`;
      ctx.fill();
    }
  }

  function tick() {
    time += 0.012;
    pointer.x += (pointer.targetX - pointer.x) * 0.06;
    pointer.y += (pointer.targetY - pointer.y) * 0.06;

    for (const p of particles) {
      p.x += p.speedX;
      p.y += p.speedY;
      if (p.x < -0.02) p.x = 1.02;
      if (p.x > 1.02) p.x = -0.02;
      if (p.y < -0.02) p.y = 1.02;
    }

    drawFrame(time);
    rafId = window.requestAnimationFrame(tick);
  }

  function startOrPause() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (reducedMotionQuery.matches) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    pointer.targetX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    pointer.targetY = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
  });

  stage.addEventListener('pointerleave', () => {
    pointer.targetX = 0.65;
    pointer.targetY = 0.44;
  });

  window.addEventListener('resize', resize, { passive: true });
  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', startOrPause);
  }

  resize();
  startOrPause();
}

/* --------------------------------------------------------------------------
   2. Header Scroll State & Full-Screen Theatrical Menu Overlay
   -------------------------------------------------------------------------- */
function initHeaderAndMenu() {
  const header = document.getElementById('site-header');
  const openBtn = document.getElementById('menu-open-btn');
  const closeBtn = document.getElementById('menu-close-btn');
  const overlay = document.getElementById('studio-menu');
  const previewVisual = document.getElementById('overlay-preview-visual');
  const previewKicker = document.getElementById('overlay-preview-kicker');
  const previewCaption = document.getElementById('overlay-preview-caption');
  const navLinks = overlay ? Array.from(overlay.querySelectorAll('.overlay-nav-link')) : [];

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function updateMenuPreview(key) {
    const data = MENU_PREVIEWS[key] || MENU_PREVIEWS.projects;
    if (previewVisual) previewVisual.innerHTML = data.html;
    if (previewKicker) previewKicker.textContent = data.kicker;
    if (previewCaption) previewCaption.textContent = data.caption;

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.menuPreview === key);
    });
  }

  function openMenu() {
    if (!overlay || !openBtn) return;
    overlay.hidden = false;
    window.requestAnimationFrame(() => {
      overlay.classList.add('is-open');
    });
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    updateMenuPreview('projects');
    if (closeBtn) closeBtn.focus();
  }

  function closeMenu(restoreFocus = true) {
    if (!overlay || !openBtn || overlay.hidden) return;
    overlay.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    window.setTimeout(() => {
      if (!overlay.classList.contains('is-open')) {
        overlay.hidden = true;
      }
    }, 320);
    if (restoreFocus) openBtn.focus();
  }

  if (openBtn) openBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', () => closeMenu(true));

  navLinks.forEach((link) => {
    const key = link.dataset.menuPreview;
    link.addEventListener('mouseenter', () => updateMenuPreview(key));
    link.addEventListener('focus', () => updateMenuPreview(key));
    link.addEventListener('click', () => closeMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay && overlay.classList.contains('is-open')) {
      closeMenu(true);
    }
  });

  updateMenuPreview('projects');
}

/* --------------------------------------------------------------------------
   3. Featured Projects Exhibition & Index View + Slide-Over Detail Sheet
   -------------------------------------------------------------------------- */
function renderProjects() {
  const exhibitionGrid = document.getElementById('exhibition-grid');
  const indexLayout = document.getElementById('index-view-layout');
  const indexRows = document.getElementById('index-rows');
  if (!exhibitionGrid || !indexLayout || !indexRows) return;

  const filtered = getFilteredProjects();

  // Keep hovered index preview valid within filtered list
  if (!filtered.some((p) => p.id === state.hoveredIndexId) && filtered.length > 0) {
    state.hoveredIndexId = filtered[0].id;
  }

  // Toggle visible container
  const isIndex = state.viewMode === 'index';
  exhibitionGrid.classList.toggle('is-hidden', isIndex);
  indexLayout.classList.toggle('is-hidden', !isIndex);

  // Render Exhibition View tiles (Borderless art + crisp discipline + Syne title + 1-line hook)
  exhibitionGrid.innerHTML = filtered
    .map(
      (project) => `
      <button
        type="button"
        class="exhibition-tile"
        data-open-project="${project.id}"
        aria-label="Inspect ${escapeHtml(project.title)} capstone blueprint"
      >
        <div class="exhibition-art-wrap">
          <div class="exhibition-art-media">
            ${renderProjectArtwork(project)}
          </div>
          <span class="exhibition-hover-cue" aria-hidden="true">&#8599;</span>
        </div>
        <div class="exhibition-caption">
          <span class="exhibition-discipline">${escapeHtml(project.domain)} &middot; ${escapeHtml(project.edition)}</span>
          <h3 class="exhibition-title">${escapeHtml(project.title)}</h3>
          <p class="exhibition-hook">${escapeHtml(project.hook)}</p>
        </div>
      </button>
    `
    )
    .join('');

  // Render Index View rows
  indexRows.innerHTML = filtered
    .map((project) => {
      const isHovered = project.id === state.hoveredIndexId;
      return `
        <button
          type="button"
          class="index-row-btn${isHovered ? ' is-hovered' : ''}"
          data-open-project="${project.id}"
          data-index-preview="${project.id}"
          aria-label="Inspect ${escapeHtml(project.title)} capstone blueprint"
        >
          <span class="index-row-num">${project.index}</span>
          <span class="index-row-title">${escapeHtml(project.title)}</span>
          <span class="index-row-domain">${escapeHtml(project.domain)}</span>
          <span class="index-row-arrow" aria-hidden="true">&#8599;</span>
        </button>
      `;
    })
    .join('');

  updateIndexPreview(state.hoveredIndexId);
}

function updateIndexPreview(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];
  if (!project) return;
  state.hoveredIndexId = project.id;

  const frame = document.getElementById('index-preview-frame');
  const tag = document.getElementById('index-preview-tag');
  const hook = document.getElementById('index-preview-hook');

  if (frame) frame.innerHTML = renderProjectArtwork(project);
  if (tag) tag.textContent = `${project.domain} · ${project.edition}`;
  if (hook) hook.textContent = project.hook;

  const rows = document.querySelectorAll('.index-row-btn');
  rows.forEach((row) => {
    row.classList.toggle('is-hovered', row.dataset.indexPreview === project.id);
  });
}

function initProjectsControls() {
  const filterGroup = document.getElementById('domain-filters');
  const exhibitionBtn = document.getElementById('view-exhibition-btn');
  const indexBtn = document.getElementById('view-index-btn');
  const exhibitionGrid = document.getElementById('exhibition-grid');
  const indexRows = document.getElementById('index-rows');

  if (filterGroup) {
    filterGroup.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-pill');
      if (!btn) return;
      state.activeDomain = btn.dataset.domain || 'All';
      filterGroup.querySelectorAll('.filter-pill').forEach((pill) => {
        const active = pill === btn;
        pill.classList.toggle('is-active', active);
        pill.setAttribute('aria-pressed', String(active));
      });
      renderProjects();
    });
  }

  function setViewMode(mode) {
    state.viewMode = mode;
    if (exhibitionBtn) {
      const active = mode === 'exhibition';
      exhibitionBtn.classList.toggle('is-active', active);
      exhibitionBtn.setAttribute('aria-pressed', String(active));
    }
    if (indexBtn) {
      const active = mode === 'index';
      indexBtn.classList.toggle('is-active', active);
      indexBtn.setAttribute('aria-pressed', String(active));
    }
    renderProjects();
  }

  if (exhibitionBtn) exhibitionBtn.addEventListener('click', () => setViewMode('exhibition'));
  if (indexBtn) indexBtn.addEventListener('click', () => setViewMode('index'));

  if (exhibitionGrid) {
    exhibitionGrid.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-open-project]');
      if (!trigger) return;
      openProjectSheet(trigger.dataset.openProject, trigger);
    });
  }

  if (indexRows) {
    indexRows.addEventListener('mouseover', (event) => {
      const row = event.target.closest('[data-index-preview]');
      if (!row) return;
      if (row.dataset.indexPreview !== state.hoveredIndexId) {
        updateIndexPreview(row.dataset.indexPreview);
      }
    });

    indexRows.addEventListener('focusin', (event) => {
      const row = event.target.closest('[data-index-preview]');
      if (!row) return;
      updateIndexPreview(row.dataset.indexPreview);
    });

    indexRows.addEventListener('click', (event) => {
      const row = event.target.closest('[data-open-project]');
      if (!row) return;
      openProjectSheet(row.dataset.openProject, row);
    });
  }

  renderProjects();
}

/* --------------------------------------------------------------------------
   Cinematic Slide-Over Project Detail Sheet
   -------------------------------------------------------------------------- */
function renderSheetTab(tabKey) {
  state.activeSheetTab = tabKey;
  const tabBtns = document.querySelectorAll('[data-sheet-tab]');
  tabBtns.forEach((btn) => {
    const active = btn.dataset.sheetTab === tabKey;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const panels = {
    brief: document.getElementById('panel-brief'),
    architecture: document.getElementById('panel-architecture'),
    reviews: document.getElementById('panel-reviews')
  };

  Object.entries(panels).forEach(([key, panel]) => {
    if (panel) panel.classList.toggle('is-hidden', key !== tabKey);
  });
}

function openProjectSheet(projectId, triggerEl) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  state.activeProjectId = project.id;
  state.lastTriggerEl = triggerEl || document.activeElement;

  const backdrop = document.getElementById('sheet-backdrop');
  const sheet = document.getElementById('project-sheet');
  const scrollArea = document.getElementById('sheet-scroll');
  const domainEl = document.getElementById('sheet-domain');
  const visualEl = document.getElementById('sheet-visual');
  const titleEl = document.getElementById('sheet-title');
  const hookEl = document.getElementById('sheet-hook');
  const briefPanel = document.getElementById('panel-brief');
  const archPanel = document.getElementById('panel-architecture');
  const reviewsPanel = document.getElementById('panel-reviews');
  const closeBtn = document.getElementById('sheet-close-btn');

  if (!sheet || !backdrop) return;

  if (domainEl) domainEl.textContent = `${project.domain} · ${project.edition}`;
  if (visualEl) visualEl.innerHTML = renderProjectArtwork(project);
  if (titleEl) titleEl.textContent = project.title;
  if (hookEl) hookEl.textContent = project.hook;

  if (briefPanel) {
    briefPanel.innerHTML = `
      <div class="sheet-panel-card">
        <span class="sheet-panel-label">Project Story</span>
        <p class="sheet-panel-copy">${escapeHtml(project.story)}</p>
      </div>
      <div class="sheet-panel-card">
        <span class="sheet-panel-label">What You Demonstrate Live</span>
        <p class="sheet-panel-copy">${escapeHtml(project.liveDemo)}</p>
      </div>
    `;
  }

  if (archPanel) {
    archPanel.innerHTML = `
      <div class="sheet-panel-card">
        <span class="sheet-panel-label">System Flow</span>
        <div class="arch-flow-list">
          ${project.architecture
            .map(
              (layer) => `
            <div class="arch-flow-item">
              <span class="arch-flow-stage">${escapeHtml(layer.stage)}</span>
              <span>${escapeHtml(layer.detail)}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
      <div class="sheet-panel-card">
        <span class="sheet-panel-label">Core Technologies You Master</span>
        <div class="sheet-stack-chips">
          ${project.stack.map((tech) => `<span class="stack-chip">${escapeHtml(tech)}</span>`).join('')}
        </div>
      </div>
    `;
  }

  if (reviewsPanel) {
    reviewsPanel.innerHTML = `
      <div class="milestone-list">
        ${project.reviews
          .map(
            (step) => `
          <div class="milestone-item">
            <span class="milestone-badge">${escapeHtml(step.code)}</span>
            <div>
              <h3 class="milestone-title">${escapeHtml(step.title)}</h3>
              <p class="milestone-desc">${escapeHtml(step.desc)}</p>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  renderSheetTab('brief');
  if (scrollArea) scrollArea.scrollTop = 0;

  backdrop.hidden = false;
  sheet.hidden = false;
  document.body.classList.add('no-scroll');

  window.requestAnimationFrame(() => {
    backdrop.classList.add('is-open');
    sheet.classList.add('is-open');
  });

  if (closeBtn) closeBtn.focus();
}

function closeProjectSheet(restoreFocus = true) {
  const backdrop = document.getElementById('sheet-backdrop');
  const sheet = document.getElementById('project-sheet');
  if (!sheet || !backdrop || sheet.hidden) return;

  backdrop.classList.remove('is-open');
  sheet.classList.remove('is-open');
  document.body.classList.remove('no-scroll');

  window.setTimeout(() => {
    if (!sheet.classList.contains('is-open')) {
      sheet.hidden = true;
      backdrop.hidden = true;
    }
  }, 420);

  if (restoreFocus && state.lastTriggerEl && typeof state.lastTriggerEl.focus === 'function') {
    state.lastTriggerEl.focus();
  }
}

function initProjectSheetEvents() {
  const backdrop = document.getElementById('sheet-backdrop');
  const closeBtn = document.getElementById('sheet-close-btn');
  const launchBtn = document.getElementById('sheet-launch-btn');
  const sheetTabs = document.querySelectorAll('[data-sheet-tab]');

  if (backdrop) backdrop.addEventListener('click', () => closeProjectSheet(true));
  if (closeBtn) closeBtn.addEventListener('click', () => closeProjectSheet(true));

  sheetTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      renderSheetTab(btn.dataset.sheetTab || 'brief');
    });
  });

  if (launchBtn) {
    launchBtn.addEventListener('click', () => {
      const project = PROJECTS.find((p) => p.id === state.activeProjectId);
      closeProjectSheet(false);
      if (project) {
        applyEnquiryPrefill(
          'Final-Year Project',
          `${project.title} (${project.domain})`,
          `Interested in building a final-year capstone inspired by ${project.title} (${project.domain}).`
        );
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    const sheet = document.getElementById('project-sheet');
    if (event.key === 'Escape' && sheet && sheet.classList.contains('is-open')) {
      closeProjectSheet(true);
    }
  });
}

/* --------------------------------------------------------------------------
   4. Full-Bleed Obsidian Courses Theater (#courses)
   -------------------------------------------------------------------------- */
function renderCourses() {
  const grid = document.getElementById('course-cards-grid');
  if (!grid) return;

  grid.innerHTML = COURSES.map((course) => {
    const isActive = course.id === state.activeCourseId;
    return `
      <button
        type="button"
        class="course-card-btn${isActive ? ' is-active' : ''}"
        role="tab"
        aria-selected="${String(isActive)}"
        aria-controls="course-preview-panel"
        data-course-id="${course.id}"
      >
        <div class="course-card-top">
          <span class="course-card-index">${course.index}</span>
          <span class="course-card-indicator" aria-hidden="true"></span>
        </div>
        <div>
          <h3 class="course-card-title">${escapeHtml(course.title)}</h3>
          <p class="course-card-tagline">${escapeHtml(course.tagline)}</p>
        </div>
      </button>
    `;
  }).join('');

  updateCoursePreview(state.activeCourseId);
}

function updateCoursePreview(courseId) {
  const course = COURSES.find((c) => c.id === courseId) || COURSES[0];
  if (!course) return;
  state.activeCourseId = course.id;

  const artEl = document.getElementById('course-preview-art');
  const kickerEl = document.getElementById('course-preview-kicker');
  const headingEl = document.getElementById('course-preview-heading');
  const summaryEl = document.getElementById('course-preview-summary');
  const toolsEl = document.getElementById('course-preview-tools');
  const buildsEl = document.getElementById('course-builds-list');
  const audienceEl = document.getElementById('course-audience-note');

  if (artEl) artEl.innerHTML = course.artSvg;
  if (kickerEl) kickerEl.textContent = course.kicker;
  if (headingEl) headingEl.textContent = course.title;
  if (summaryEl) summaryEl.textContent = course.summary;
  if (toolsEl) {
    toolsEl.innerHTML = course.tools
      .map((tool) => `<span class="stack-chip">${escapeHtml(tool)}</span>`)
      .join('');
  }
  if (buildsEl) {
    buildsEl.innerHTML = course.builds
      .map(
        (item) => `
        <li class="course-builds-item">
          <span class="course-builds-bullet" aria-hidden="true">+</span>
          <span>${escapeHtml(item)}</span>
        </li>
      `
      )
      .join('');
  }
  if (audienceEl) audienceEl.textContent = course.audience;

  document.querySelectorAll('.course-card-btn').forEach((btn) => {
    const active = btn.dataset.courseId === course.id;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function initCoursesTheater() {
  const grid = document.getElementById('course-cards-grid');
  const ctaBtn = document.getElementById('course-cta-btn');

  if (grid) {
    grid.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-course-id]');
      if (!btn) return;
      updateCoursePreview(btn.dataset.courseId);
    });
  }

  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      const course = COURSES.find((c) => c.id === state.activeCourseId);
      if (!course) return;
      applyEnquiryPrefill(
        'Practical Technical Course',
        `${course.title} Course`,
        `Looking for syllabus structure and upcoming batch schedule for the ${course.title} practical course.`
      );
    });
  }

  renderCourses();
}

/* --------------------------------------------------------------------------
   5. Global Pre-Fill Helpers & Studio Consultation Form Validation (#enquire)
   -------------------------------------------------------------------------- */
function applyEnquiryPrefill(trackValue, displayLabel, defaultNote) {
  const banner = document.getElementById('prefill-banner');
  const bannerVal = document.getElementById('prefill-value');
  const trackSelect = document.getElementById('interest-track');
  const goalsInput = document.getElementById('project-goals');
  const enquireSection = document.getElementById('enquire');
  const form = document.getElementById('enquiry-form');
  const receipt = document.getElementById('enquiry-receipt');

  state.prefillContext = { track: trackValue, label: displayLabel };

  // Make sure form is visible if receipt was showing
  if (form && receipt) {
    form.classList.remove('is-hidden');
    receipt.classList.add('is-hidden');
  }

  if (banner && bannerVal) {
    bannerVal.textContent = displayLabel;
    banner.classList.remove('is-hidden');
  }

  if (trackSelect && trackValue) {
    trackSelect.value = trackValue;
    clearFieldError('interestTrack');
  }

  if (goalsInput && defaultNote && !goalsInput.value.trim()) {
    goalsInput.value = defaultNote;
  }

  if (enquireSection) {
    enquireSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const nameInput = document.getElementById('student-name');
  window.setTimeout(() => {
    if (nameInput) nameInput.focus({ preventScroll: true });
  }, 460);
}

function clearFieldError(fieldName) {
  const wrapper = document.querySelector(`.form-field[data-field="${fieldName}"]`);
  const errorEl = document.getElementById(`error-${fieldName}`);
  if (wrapper) wrapper.classList.remove('has-error');
  if (errorEl) errorEl.textContent = '';
}

function setFieldError(fieldName, message) {
  const wrapper = document.querySelector(`.form-field[data-field="${fieldName}"]`);
  const errorEl = document.getElementById(`error-${fieldName}`);
  if (wrapper) wrapper.classList.add('has-error');
  if (errorEl) errorEl.textContent = message;
}

function initEnquiryForm() {
  const form = document.getElementById('enquiry-form');
  const receipt = document.getElementById('enquiry-receipt');
  const receiptList = document.getElementById('receipt-summary-list');
  const clearPrefillBtn = document.getElementById('prefill-clear-btn');
  const prefillBanner = document.getElementById('prefill-banner');
  const copyBtn = document.getElementById('copy-receipt-btn');
  const editBtn = document.getElementById('edit-enquiry-btn');

  // Wire all direct pre-fill triggers (header CTA, internship & IPT cards)
  document.querySelectorAll('[data-prefill-track]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      const track = trigger.dataset.prefillTrack;
      const label = trigger.dataset.prefillLabel || track;
      if (trigger.tagName === 'A') {
        event.preventDefault();
      }
      applyEnquiryPrefill(
        track,
        label,
        `Exploring ${label} at SYFA Studio. Please share next steps and available schedules.`
      );
    });
  });

  if (clearPrefillBtn && prefillBanner) {
    clearPrefillBtn.addEventListener('click', () => {
      state.prefillContext = null;
      prefillBanner.classList.add('is-hidden');
    });
  }

  if (!form) return;

  // Live clear inline errors as student types
  form.addEventListener('input', (event) => {
    const target = event.target;
    if (target && target.name) {
      clearFieldError(target.name);
    }
  });

  form.addEventListener('change', (event) => {
    const target = event.target;
    if (target && target.name) {
      clearFieldError(target.name);
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const studentName = String(data.get('studentName') || '').trim();
    const studentEmail = String(data.get('studentEmail') || '').trim();
    const studentPhone = String(data.get('studentPhone') || '').trim();
    const studentBranch = String(data.get('studentBranch') || '').trim();
    const interestTrack = String(data.get('interestTrack') || '').trim();
    const projectGoals = String(data.get('projectGoals') || '').trim();

    let firstInvalidField = null;

    const markError = (name, msg, elId) => {
      setFieldError(name, msg);
      if (!firstInvalidField) firstInvalidField = document.getElementById(elId);
    };

    if (studentName.length < 2) {
      markError('studentName', 'Please enter your full name.', 'student-name');
    } else {
      clearFieldError('studentName');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(studentEmail)) {
      markError('studentEmail', 'Please enter a valid email address.', 'student-email');
    } else {
      clearFieldError('studentEmail');
    }

    const digitsCount = studentPhone.replace(/\D/g, '').length;
    if (digitsCount < 8) {
      markError('studentPhone', 'Please enter a valid phone or WhatsApp number.', 'student-phone');
    } else {
      clearFieldError('studentPhone');
    }

    if (studentBranch.length < 2) {
      markError('studentBranch', 'Please share your degree and branch (e.g., B.E. CSE).', 'student-branch');
    } else {
      clearFieldError('studentBranch');
    }

    if (!interestTrack) {
      markError('interestTrack', 'Please choose a studio program track.', 'interest-track');
    } else {
      clearFieldError('interestTrack');
    }

    if (firstInvalidField) {
      firstInvalidField.focus();
      return;
    }

    const selectedLabel = state.prefillContext ? state.prefillContext.label : 'General Studio Consultation';

    // Build honest local prototype preview receipt
    if (receiptList) {
      receiptList.innerHTML = `
        <div>
          <dt class="receipt-item-label">Student Name</dt>
          <dd class="receipt-item-val">${escapeHtml(studentName)}</dd>
        </div>
        <div>
          <dt class="receipt-item-label">Email</dt>
          <dd class="receipt-item-val">${escapeHtml(studentEmail)}</dd>
        </div>
        <div>
          <dt class="receipt-item-label">Phone / WhatsApp</dt>
          <dd class="receipt-item-val">${escapeHtml(studentPhone)}</dd>
        </div>
        <div>
          <dt class="receipt-item-label">Degree &amp; Branch</dt>
          <dd class="receipt-item-val">${escapeHtml(studentBranch)}</dd>
        </div>
        <div>
          <dt class="receipt-item-label">Program Track</dt>
          <dd class="receipt-item-val">${escapeHtml(interestTrack)}</dd>
        </div>
        <div>
          <dt class="receipt-item-label">Referenced Studio Item</dt>
          <dd class="receipt-item-val">${escapeHtml(selectedLabel)}</dd>
        </div>
        <div class="receipt-item--full">
          <dt class="receipt-item-label">Goals &amp; Timeline</dt>
          <dd class="receipt-item-val">${escapeHtml(projectGoals || 'No additional notes entered.')}</dd>
        </div>
      `;
    }

    state.lastSubmittedSummary = [
      'SYFA Studio Enquiry Preview',
      `Name: ${studentName}`,
      `Email: ${studentEmail}`,
      `Phone/WhatsApp: ${studentPhone}`,
      `Degree & Branch: ${studentBranch}`,
      `Track: ${interestTrack}`,
      `Context: ${selectedLabel}`,
      `Notes: ${projectGoals || 'None'}`
    ].join('\n');

    form.classList.add('is-hidden');
    if (prefillBanner) prefillBanner.classList.add('is-hidden');
    if (receipt) {
      receipt.classList.remove('is-hidden');
      receipt.focus();
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!state.lastSubmittedSummary) return;
      const labelSpan = copyBtn.querySelector('span');
      try {
        await navigator.clipboard.writeText(state.lastSubmittedSummary);
        if (labelSpan) labelSpan.textContent = 'Summary Copied';
        window.setTimeout(() => {
          if (labelSpan) labelSpan.textContent = 'Copy Summary';
        }, 2200);
      } catch {
        if (labelSpan) labelSpan.textContent = 'Select & Copy Manually';
        window.setTimeout(() => {
          if (labelSpan) labelSpan.textContent = 'Copy Summary';
        }, 2200);
      }
    });
  }

  if (editBtn) {
    editBtn.addEventListener('click', () => {
      if (receipt) receipt.classList.add('is-hidden');
      form.classList.remove('is-hidden');
      if (state.prefillContext && prefillBanner) {
        prefillBanner.classList.remove('is-hidden');
      }
      const nameInput = document.getElementById('student-name');
      if (nameInput) nameInput.focus();
    });
  }
}

/* --------------------------------------------------------------------------
   Bootstrap
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initHeroStageCanvas();
  initHeaderAndMenu();
  initProjectsControls();
  initProjectSheetEvents();
  initCoursesTheater();
  initEnquiryForm();
});
