import type { CourseItem, ProjectItem } from '@/types/content';

interface ProjectArtworkProps {
  artworkKey: ProjectItem['artworkKey'];
  title: string;
  compact?: boolean;
}

interface CourseArtworkProps {
  artworkKey: CourseItem['artworkKey'];
  title: string;
}

const INK = '#111318';
const SLATE = '#686E7B';
const CANVAS = '#F7F6F2';
const WHITE = '#FFFFFF';
const MONO = 'var(--font-mono), monospace';

const HUE = {
  cobalt: '#2451FF',
  mint: '#00B274',
  amber: '#D98A00',
  coral: '#DC3545',
  iris: '#6842FF',
} as const;

function DraftingGrid({
  width,
  height,
  step = 32,
}: {
  width: number;
  height: number;
  step?: number;
}) {
  const verticals: number[] = [];
  for (let x = step; x < width; x += step) verticals.push(x);
  const horizontals: number[] = [];
  for (let y = step; y < height; y += step) horizontals.push(y);

  return (
    <g stroke={INK} strokeOpacity="0.055" strokeWidth="1">
      {verticals.map((x) => (
        <line key={`v-${x}`} x1={x} y1={0} x2={x} y2={height} />
      ))}
      {horizontals.map((y) => (
        <line key={`h-${y}`} x1={0} y1={y} x2={width} y2={y} />
      ))}
    </g>
  );
}

function CardSurface({
  x,
  y,
  w,
  h,
  rx = 12,
  stroke = INK,
  strokeOpacity = 0.12,
  fill = WHITE,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
  stroke?: string;
  strokeOpacity?: number;
  fill?: string;
}) {
  return (
    <g>
      <rect x={x} y={y + 6} width={w} height={h} rx={rx} fill={INK} fillOpacity="0.05" />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={rx}
        fill={fill}
        stroke={stroke}
        strokeOpacity={strokeOpacity}
        strokeWidth="1"
      />
    </g>
  );
}

function MonoText({
  x,
  y,
  children,
  fill = SLATE,
  size = 10,
  anchor = 'start',
}: {
  x: number;
  y: number;
  children: string;
  fill?: string;
  size?: number;
  anchor?: 'start' | 'middle' | 'end';
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontFamily={MONO}
      fontSize={size}
      fontWeight="600"
      textAnchor={anchor}
      letterSpacing="0.05em"
    >
      {children}
    </text>
  );
}

function renderProjectSvg(artworkKey: ProjectItem['artworkKey'], title: string) {
  switch (artworkKey) {
    /* 1. PulseGrid Cloud Ops — Cobalt */
    case 'totems': {
      const accent = HUE.cobalt;
      return (
        <svg
          viewBox="0 0 640 380"
          fill="none"
          role="img"
          aria-label={`${title} architectural topology diagram`}
        >
          <rect width="640" height="380" fill={CANVAS} />
          <DraftingGrid width={640} height={380} step={32} />

          {/* Left: API Ingress / Load Balancer plane */}
          <CardSurface x={38} y={54} w={174} h={150} rx={12} />
          <rect x={54} y={70} width={118} height={20} rx={5} fill={accent} fillOpacity="0.12" />
          <MonoText x={62} y={84} fill={accent} size={10}>
            LOAD BALANCER
          </MonoText>
          <MonoText x={54} y={110} fill={INK} size={10}>
            API INGRESS · TLS
          </MonoText>
          {/* Ingress distributor rail */}
          <line x1={54} y1={134} x2={192} y2={134} stroke={INK} strokeOpacity="0.14" strokeWidth="1" />
          <rect x={54} y={148} width={140} height={10} rx={3} fill={INK} fillOpacity="0.06" />
          <rect x={54} y={148} width={96} height={10} rx={3} fill={accent} fillOpacity="0.85" />
          <rect x={54} y={168} width={140} height={10} rx={3} fill={INK} fillOpacity="0.06" />
          <rect x={54} y={168} width={68} height={10} rx={3} fill={INK} fillOpacity="0.35" />
          <circle cx={192} cy={128} r={4} fill={accent} />

          {/* Routing topology connectors */}
          <g stroke={accent} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M212 128H258V80H310" />
            <path d="M212 128H310" />
            <path d="M212 128H258V176H310" stroke={INK} strokeOpacity="0.35" />
          </g>
          <circle cx={258} cy={128} r={4} fill={WHITE} stroke={accent} strokeWidth="1.75" />

          {/* Right: 3-Node Cluster Topology */}
          {[
            { y: 50, name: 'node-01', load: 74, active: true },
            { y: 106, name: 'node-02', load: 58, active: true },
            { y: 162, name: 'node-03', load: 42, active: false },
          ].map((node) => (
            <g key={node.name}>
              <CardSurface x={310} y={node.y} w={292} h={46} rx={10} />
              <circle
                cx={330}
                cy={node.y + 23}
                r={4.5}
                fill={node.active ? accent : SLATE}
                fillOpacity={node.active ? 1 : 0.45}
              />
              <MonoText x={344} y={node.y + 27} fill={INK} size={11}>
                {node.name}
              </MonoText>
              <rect
                x={424}
                y={node.y + 18}
                width={108}
                height={10}
                rx={5}
                fill={INK}
                fillOpacity="0.07"
              />
              <rect
                x={424}
                y={node.y + 18}
                width={node.load}
                height={10}
                rx={5}
                fill={node.active ? accent : SLATE}
                fillOpacity={node.active ? 0.85 : 0.45}
              />
              <MonoText x={586} y={node.y + 27} fill={SLATE} size={10} anchor="end">
                {node.active ? 'READY' : 'SYNC'}
              </MonoText>
            </g>
          ))}

          {/* Bottom: Live Latency Telemetry Spline Card */}
          <CardSurface x={38} y={232} w={564} h={108} rx={12} />
          <MonoText x={58} y={256} fill={SLATE} size={10}>
            CLUSTER LATENCY TELEMETRY (p95)
          </MonoText>
          {/* Health pulse dot & uptime badge */}
          <circle cx={510} cy={252} r={8} fill={accent} fillOpacity="0.14" />
          <circle cx={510} cy={252} r={3.5} fill={accent} />
          <MonoText x={526} y={256} fill={INK} size={11}>
            99.98%
          </MonoText>

          {/* Subtle horizontal chart guide lines */}
          <line x1={58} y1={276} x2={582} y2={276} stroke={INK} strokeOpacity="0.06" strokeWidth="1" />
          <line x1={58} y1={300} x2={582} y2={300} stroke={INK} strokeOpacity="0.06" strokeWidth="1" />
          <line x1={58} y1={324} x2={582} y2={324} stroke={INK} strokeOpacity="0.08" strokeWidth="1" />

          {/* Smooth latency spline area + stroke */}
          <path
            d="M58 314 C112 312, 138 286, 188 292 C238 298, 266 274, 320 280 C374 286, 404 268, 456 276 C508 284, 536 270, 582 272 L582 324 L58 324 Z"
            fill={accent}
            fillOpacity="0.12"
          />
          <path
            d="M58 314 C112 312, 138 286, 188 292 C238 298, 266 274, 320 280 C374 286, 404 268, 456 276 C508 284, 536 270, 582 272"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx={320} cy={280} r={3.5} fill={WHITE} stroke={accent} strokeWidth="2" />
          <circle cx={582} cy={272} r={4} fill={accent} />
        </svg>
      );
    }

    /* 2. VisionAid MedScan — Mint */
    case 'vision': {
      const accent = HUE.mint;
      return (
        <svg
          viewBox="0 0 640 380"
          fill="none"
          role="img"
          aria-label={`${title} medical imaging Grad-CAM schematic`}
        >
          <rect width="640" height="380" fill={CANVAS} />
          <DraftingGrid width={640} height={380} step={32} />

          {/* Left: Elevated Retinal Scan Frame */}
          <CardSurface x={42} y={44} w={316} h={292} rx={14} />
          <MonoText x={62} y={70} fill={INK} size={10}>
            OPTICAL SCAN · ROI
          </MonoText>
          <rect x={262} y={55} width={76} height={20} rx={5} fill={accent} fillOpacity="0.12" />
          <MonoText x={300} y={69} fill={accent} size={10} anchor="middle">
            Grad-CAM
          </MonoText>

          {/* Inner scan viewport */}
          <rect
            x={62}
            y={86}
            width={276}
            height={226}
            rx={10}
            fill={CANVAS}
            stroke={INK}
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          {/* Crosshair axes */}
          <line x1={200} y1={98} x2={200} y2={300} stroke={INK} strokeOpacity="0.12" strokeWidth="1" strokeDasharray="4 4" />
          <line x1={74} y1={199} x2={326} y2={199} stroke={INK} strokeOpacity="0.12" strokeWidth="1" strokeDasharray="4 4" />

          {/* Concentric Grad-CAM thermal probability contour isolines */}
          <ellipse cx={208} cy={196} rx={84} ry={72} fill={accent} fillOpacity="0.08" stroke={accent} strokeOpacity="0.35" strokeWidth="1.25" strokeDasharray="5 4" />
          <ellipse cx={210} cy={194} rx={58} ry={48} fill={accent} fillOpacity="0.14" stroke={accent} strokeOpacity="0.6" strokeWidth="1.5" />
          <ellipse cx={212} cy={192} rx={32} ry={26} fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="1.75" />
          <circle cx={212} cy={192} r={6} fill={accent} />
          <circle cx={212} cy={192} r={2} fill={WHITE} />

          {/* Precision reticle corner brackets */}
          <g stroke={INK} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M84 118V104H98" />
            <path d="M316 118V104H302" />
            <path d="M84 280V294H98" />
            <path d="M316 280V294H302" />
          </g>

          {/* Connector line from scan to confidence panel */}
          <path d="M358 196H390" stroke={accent} strokeWidth="1.75" strokeDasharray="4 3" />
          <circle cx={358} cy={196} r={3.5} fill={accent} />

          {/* Right: Layered Diagnostic Confidence Panel */}
          <CardSurface x={390} y={64} w={208} h={252} rx={12} />
          <MonoText x={410} y={92} fill={SLATE} size={10}>
            DIAGNOSTIC SCORE
          </MonoText>
          <text
            x={410}
            y={134}
            fill={INK}
            fontFamily={MONO}
            fontSize="30"
            fontWeight="700"
            letterSpacing="-0.03em"
          >
            0.94
          </text>
          <rect x={502} y={114} width={76} height={20} rx={5} fill={accent} fillOpacity="0.12" />
          <MonoText x={540} y={128} fill={accent} size={10} anchor="middle">
            VERIFIED
          </MonoText>

          <line x1={410} y1={154} x2={578} y2={154} stroke={INK} strokeOpacity="0.1" strokeWidth="1" />

          {/* Confidence bars */}
          {[
            { label: 'STAGE-II', val: '0.94', w: 156, primary: true, y: 178 },
            { label: 'EXUDATE', val: '0.18', w: 34, primary: false, y: 222 },
            { label: 'BASELINE', val: '0.04', w: 12, primary: false, y: 266 },
          ].map((row) => (
            <g key={row.label}>
              <MonoText x={410} y={row.y} fill={row.primary ? INK : SLATE} size={10}>
                {row.label}
              </MonoText>
              <MonoText x={578} y={row.y} fill={row.primary ? accent : SLATE} size={10} anchor="end">
                {row.val}
              </MonoText>
              <rect x={410} y={row.y + 8} width={168} height={8} rx={4} fill={INK} fillOpacity="0.07" />
              <rect
                x={410}
                y={row.y + 8}
                width={row.w}
                height={8}
                rx={4}
                fill={row.primary ? accent : SLATE}
                fillOpacity={row.primary ? 0.9 : 0.35}
              />
            </g>
          ))}
        </svg>
      );
    }

    /* 3. SenseDesk Campus IoT — Amber */
    case 'hardware': {
      const accent = HUE.amber;
      return (
        <svg
          viewBox="0 0 640 380"
          fill="none"
          role="img"
          aria-label={`${title} ESP32 IoT sensor PCB and telemetry schematic`}
        >
          <rect width="640" height="380" fill={CANVAS} />
          <DraftingGrid width={640} height={380} step={32} />

          {/* Left: ESP32 / Sensor PCB Footprint Card */}
          <CardSurface x={38} y={54} w={236} h={272} rx={14} />
          <MonoText x={58} y={80} fill={INK} size={10}>
            ESP32-S3 · EDGE NODE
          </MonoText>
          {/* Mounting holes */}
          <circle cx={254} cy={74} r={4} stroke={INK} strokeOpacity="0.25" strokeWidth="1.5" />
          <circle cx={58} cy={306} r={4} stroke={INK} strokeOpacity="0.25" strokeWidth="1.5" />
          <circle cx={254} cy={306} r={4} stroke={INK} strokeOpacity="0.25" strokeWidth="1.5" />

          {/* Copper-style 45-deg PCB trace lines */}
          <g stroke={accent} strokeOpacity="0.65" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M116 146H84L72 134V112" />
            <path d="M116 168H76V196" />
            <path d="M116 190H88L76 202V244" />
            <path d="M196 146H226L238 134V112" />
            <path d="M196 168H238" />
            <path d="M196 190H224L236 202V244" />
            <path d="M144 218V254L132 266H94" />
            <path d="M168 218V266H216" />
          </g>
          {/* Trace terminal vias */}
          <g fill={WHITE} stroke={accent} strokeWidth="1.5">
            <circle cx={72} cy={112} r={3} />
            <circle cx={76} cy={244} r={3} />
            <circle cx={238} cy={112} r={3} />
            <circle cx={236} cy={244} r={3} />
            <circle cx={94} cy={266} r={3} />
            <circle cx={216} cy={266} r={3} />
          </g>

          {/* Microcontroller IC package */}
          <rect
            x={116}
            y={128}
            width={80}
            height={90}
            rx={8}
            fill={INK}
            fillOpacity="0.04"
            stroke={INK}
            strokeWidth="1.5"
          />
          <rect x={128} y={140} width={56} height={66} rx={4} fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.25" />
          <MonoText x={156} y={177} fill={INK} size={10} anchor="middle">
            MCU
          </MonoText>
          {/* Pin notches */}
          {[142, 158, 174, 190, 206].map((py) => (
            <g key={py} stroke={INK} strokeWidth="1.5">
              <line x1={108} y1={py} x2={116} y2={py} />
              <line x1={196} y1={py} x2={204} y2={py} />
            </g>
          ))}

          {/* Center: Wireless MQTT 1883 Signal Arcs */}
          <line x1={274} y1={168} x2={300} y2={168} stroke={INK} strokeWidth="1.5" />
          <circle cx={302} cy={168} r={4} fill={accent} />
          <path d="M314 152C324 160 324 176 314 184" stroke={accent} strokeWidth="1.75" strokeLinecap="round" />
          <path d="M326 138C342 154 342 182 326 198" stroke={accent} strokeOpacity="0.65" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M338 124C360 148 360 188 338 212" stroke={accent} strokeOpacity="0.32" strokeWidth="1.75" strokeLinecap="round" />
          <rect x={286} y={224} width={80} height={20} rx={5} fill={accent} fillOpacity="0.12" />
          <MonoText x={326} y={238} fill={accent} size={10} anchor="middle">
            MQTT 1883
          </MonoText>

          {/* Right: Live Sensor Time-Series Readout Card */}
          <CardSurface x={378} y={54} w={224} h={272} rx={14} />
          <MonoText x={398} y={80} fill={SLATE} size={10}>
            CAMPUS TELEMETRY
          </MonoText>

          {/* Dual metric readout boxes */}
          <rect x={398} y={96} width={88} height={58} rx={8} fill={CANVAS} stroke={INK} strokeOpacity="0.1" />
          <MonoText x={408} y={114} fill={SLATE} size={9}>
            TEMP
          </MonoText>
          <text x={408} y={140} fill={INK} fontFamily={MONO} fontSize="16" fontWeight="700">
            22.4°C
          </text>

          <rect x={496} y={96} width={88} height={58} rx={8} fill={accent} fillOpacity="0.12" stroke={accent} strokeOpacity="0.3" />
          <MonoText x={506} y={114} fill={accent} size={9}>
            CO2
          </MonoText>
          <text x={506} y={140} fill={INK} fontFamily={MONO} fontSize="15" fontWeight="700">
            412 ppm
          </text>

          {/* Time-series chart */}
          <MonoText x={398} y={182} fill={SLATE} size={10}>
            STREAM · 5s INTERVAL
          </MonoText>
          <line x1={398} y1={206} x2={582} y2={206} stroke={INK} strokeOpacity="0.06" />
          <line x1={398} y1={242} x2={582} y2={242} stroke={INK} strokeOpacity="0.06" />
          <line x1={398} y1={278} x2={582} y2={278} stroke={INK} strokeOpacity="0.1" />

          <path
            d="M398 264 L424 252 L452 258 L480 232 L508 238 L536 218 L560 226 L582 212 L582 278 L398 278 Z"
            fill={accent}
            fillOpacity="0.12"
          />
          <path
            d="M398 264 L424 252 L452 258 L480 232 L508 238 L536 218 L560 226 L582 212"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={480} cy={232} r={3} fill={WHITE} stroke={accent} strokeWidth="1.75" />
          <circle cx={582} cy={212} r={3.5} fill={accent} />

          <MonoText x={398} y={304} fill={SLATE} size={9}>
            00:00
          </MonoText>
          <MonoText x={582} y={304} fill={SLATE} size={9} anchor="end">
            LIVE ●
          </MonoText>
        </svg>
      );
    }

    /* 4. ShieldTrace Threat Watch — Coral */
    case 'shield': {
      const accent = HUE.coral;
      return (
        <svg
          viewBox="0 0 640 380"
          fill="none"
          role="img"
          aria-label={`${title} WAF and IDS packet inspection architecture`}
        >
          <rect width="640" height="380" fill={CANVAS} />
          <DraftingGrid width={640} height={380} step={32} />

          {/* Left: Incoming Packet Stream Lanes */}
          <MonoText x={42} y={76} fill={SLATE} size={10}>
            INGRESS PACKETS
          </MonoText>

          {/* Normal traffic streams passing cleanly */}
          <path d="M42 118H254" stroke={INK} strokeOpacity="0.35" strokeWidth="1.75" />
          <path d="M352 118H466" stroke={INK} strokeOpacity="0.35" strokeWidth="1.75" />
          <rect x={92} y={113} width={22} height={10} rx={3} fill={WHITE} stroke={INK} strokeOpacity="0.28" />
          <rect x={164} y={113} width={18} height={10} rx={3} fill={WHITE} stroke={INK} strokeOpacity="0.28" />

          <path d="M42 174H254" stroke={INK} strokeOpacity="0.35" strokeWidth="1.75" />
          <path d="M352 174H466" stroke={INK} strokeOpacity="0.35" strokeWidth="1.75" />
          <rect x={118} y={169} width={26} height={10} rx={3} fill={WHITE} stroke={INK} strokeOpacity="0.28" />
          <rect x={196} y={169} width={16} height={10} rx={3} fill={WHITE} stroke={INK} strokeOpacity="0.28" />

          {/* Anomalous spike trajectory deflected by WAF */}
          <path
            d="M42 246 H112 L126 218 L140 264 L154 226 L168 246 H254"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Deflection vector into MITRE alert card */}
          <path
            d="M302 246 L340 288 H420"
            stroke={accent}
            strokeWidth="2"
            strokeDasharray="5 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={302} cy={246} r={6} fill={accent} fillOpacity="0.18" />
          <circle cx={302} cy={246} r={3} fill={accent} />

          {/* Center: Elevated WAF / IDS Inspection Plane */}
          <CardSurface x={254} y={62} w={98} h={230} rx={12} />
          <rect x={266} y={76} width={74} height={20} rx={5} fill={INK} fillOpacity="0.06" />
          <MonoText x={303} y={90} fill={INK} size={10} anchor="middle">
            WAF / IDS
          </MonoText>
          {/* Internal inspection vertical rule lines */}
          <line x1={284} y1={108} x2={284} y2={276} stroke={INK} strokeOpacity="0.1" strokeWidth="1" strokeDasharray="3 3" />
          <line x1={322} y1={108} x2={322} y2={276} stroke={INK} strokeOpacity="0.1" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={303} cy={118} r={4} fill={INK} fillOpacity="0.35" />
          <circle cx={303} cy={174} r={4} fill={INK} fillOpacity="0.35" />

          {/* Right-Top: Clean Upstream Pass-Through Card */}
          <CardSurface x={466} y={88} w={136} h={114} rx={12} />
          <MonoText x={482} y={114} fill={SLATE} size={10}>
            UPSTREAM
          </MonoText>
          <MonoText x={482} y={136} fill={INK} size={11}>
            ALLOW 200
          </MonoText>
          <rect x={482} y={152} width={104} height={8} rx={4} fill={INK} fillOpacity="0.08" />
          <rect x={482} y={152} width={84} height={8} rx={4} fill={INK} fillOpacity="0.32" />
          <rect x={482} y={170} width={68} height={8} rx={4} fill={INK} fillOpacity="0.08" />

          {/* Right-Bottom: Isolated MITRE Alert Card */}
          <CardSurface x={420} y={236} w={182} h={100} rx={12} stroke={accent} strokeOpacity={0.45} />
          <rect x={436} y={252} width={64} height={20} rx={5} fill={accent} fillOpacity="0.12" />
          <MonoText x={468} y={266} fill={accent} size={10} anchor="middle">
            MITRE
          </MonoText>
          <MonoText x={586} y={266} fill={accent} size={10} anchor="end">
            BLOCKED
          </MonoText>
          <MonoText x={436} y={294} fill={INK} size={11}>
            T1190 · ANOMALY
          </MonoText>
          <MonoText x={436} y={316} fill={SLATE} size={10}>
            QUARANTINE QUEUE
          </MonoText>
        </svg>
      );
    }

    /* 5. LearnLoop Study Hub — Iris */
    case 'isometric': {
      const accent = HUE.iris;
      return (
        <svg
          viewBox="0 0 640 380"
          fill="none"
          role="img"
          aria-label={`${title} spaced repetition and peer study schematic`}
        >
          <rect width="640" height="380" fill={CANVAS} />
          <DraftingGrid width={640} height={380} step={32} />

          {/* Left: Layered Collaborative Flashcard Stack */}
          <CardSurface x={40} y={96} w={218} h={218} rx={14} fill={CANVAS} />
          <CardSurface x={56} y={76} w={218} h={218} rx={14} fill={WHITE} />
          <CardSurface x={72} y={56} w={218} h={218} rx={14} fill={WHITE} />

          <rect x={90} y={76} width={96} height={20} rx={5} fill={accent} fillOpacity="0.12" />
          <MonoText x={100} y={90} fill={accent} size={10}>
            DECK · ALGO
          </MonoText>
          <MonoText x={270} y={90} fill={SLATE} size={10} anchor="end">
            14/20
          </MonoText>

          <rect x={90} y={114} width={166} height={10} rx={4} fill={INK} fillOpacity="0.82" />
          <rect x={90} y={134} width={132} height={8} rx={4} fill={INK} fillOpacity="0.16" />
          <rect x={90} y={150} width={150} height={8} rx={4} fill={INK} fillOpacity="0.12" />

          <line x1={90} y1={182} x2={272} y2={182} stroke={INK} strokeOpacity="0.1" />
          <MonoText x={90} y={206} fill={SLATE} size={10}>
            RECALL INTERVAL
          </MonoText>
          <rect x={90} y={220} width={182} height={34} rx={8} fill={accent} fillOpacity="0.1" stroke={accent} strokeOpacity="0.3" />
          <MonoText x={181} y={241} fill={accent} size={10} anchor="middle">
            NEXT REVIEW · +4 DAYS
          </MonoText>

          {/* Right-Top: Mathematical Spaced-Repetition Retention Curve */}
          <CardSurface x={326} y={50} w={274} h={168} rx={14} />
          <MonoText x={346} y={76} fill={INK} size={10}>
            RETENTION CURVE
          </MonoText>
          <MonoText x={580} y={76} fill={accent} size={10} anchor="end">
            Day 1 → Day 14
          </MonoText>

          {/* Axes */}
          <line x1={352} y1={96} x2={352} y2={188} stroke={INK} strokeOpacity="0.16" strokeWidth="1.25" />
          <line x1={352} y1={188} x2={578} y2={188} stroke={INK} strokeOpacity="0.16" strokeWidth="1.25" />
          <line x1={352} y1={126} x2={578} y2={126} stroke={INK} strokeOpacity="0.06" strokeDasharray="3 3" />
          <line x1={352} y1={156} x2={578} y2={156} stroke={INK} strokeOpacity="0.06" strokeDasharray="3 3" />

          {/* Spaced-repetition sawtooth reinforcement spline */}
          <path
            d="M352 108 Q386 154 414 166 L414 106 Q456 138 492 146 L492 104 Q536 120 576 124 L576 188 L352 188 Z"
            fill={accent}
            fillOpacity="0.12"
          />
          <path
            d="M352 108 Q386 154 414 166 L414 106 Q456 138 492 146 L492 104 Q536 120 576 124"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={414} cy={106} r={3.5} fill={WHITE} stroke={accent} strokeWidth="1.75" />
          <circle cx={492} cy={104} r={3.5} fill={WHITE} stroke={accent} strokeWidth="1.75" />
          <circle cx={576} cy={124} r={4} fill={accent} />

          {/* Right-Bottom: Peer Review Node Links */}
          <CardSurface x={326} y={240} w={274} h={90} rx={14} />
          <MonoText x={346} y={264} fill={SLATE} size={10}>
            PEER REVIEW GRAPH
          </MonoText>
          <line x1={380} y1={296} x2={464} y2={296} stroke={accent} strokeWidth="1.75" />
          <line x1={464} y1={296} x2={548} y2={296} stroke={INK} strokeOpacity="0.25" strokeWidth="1.75" strokeDasharray="4 3" />
          {[
            { cx: 380, label: 'P1', active: true },
            { cx: 464, label: 'P2', active: true },
            { cx: 548, label: 'P3', active: false },
          ].map((p) => (
            <g key={p.label}>
              <circle
                cx={p.cx}
                cy={296}
                r={16}
                fill={p.active ? accent : WHITE}
                fillOpacity={p.active ? 0.14 : 1}
                stroke={p.active ? accent : INK}
                strokeOpacity={p.active ? 1 : 0.25}
                strokeWidth="1.5"
              />
              <MonoText x={p.cx} y={300} fill={p.active ? accent : SLATE} size={10} anchor="middle">
                {p.label}
              </MonoText>
            </g>
          ))}
        </svg>
      );
    }

    /* 6. LedgerFlow Core Engine — Charcoal + Cobalt */
    case 'ledger': {
      const accent = HUE.cobalt;
      return (
        <svg
          viewBox="0 0 640 380"
          fill="none"
          role="img"
          aria-label={`${title} double-entry ACID ledger architecture`}
        >
          <rect width="640" height="380" fill={CANVAS} />
          <DraftingGrid width={640} height={380} step={32} />

          {/* Left: DEBIT Column */}
          <CardSurface x={38} y={50} w={194} h={198} rx={12} />
          <MonoText x={56} y={76} fill={INK} size={10}>
            DEBIT LEDGER
          </MonoText>
          <line x1={56} y1={88} x2={214} y2={88} stroke={INK} strokeOpacity="0.1" />
          {[
            { y: 112, code: 'DR 1041', amt: '-4,200' },
            { y: 150, code: 'DR 1042', amt: '-1,850' },
            { y: 188, code: 'DR 1043', amt: '-920' },
          ].map((r) => (
            <g key={r.code}>
              <MonoText x={56} y={r.y} fill={SLATE} size={10}>
                {r.code}
              </MonoText>
              <MonoText x={214} y={r.y} fill={INK} size={10} anchor="end">
                {r.amt}
              </MonoText>
              <rect x={56} y={r.y + 8} width={158} height={6} rx={3} fill={INK} fillOpacity="0.06" />
              <rect x={56} y={r.y + 8} width={92} height={6} rx={3} fill={INK} fillOpacity="0.28" />
            </g>
          ))}

          {/* Right: CREDIT Column */}
          <CardSurface x={408} y={50} w={194} h={198} rx={12} />
          <MonoText x={426} y={76} fill={INK} size={10}>
            CREDIT LEDGER
          </MonoText>
          <line x1={426} y1={88} x2={584} y2={88} stroke={INK} strokeOpacity="0.1" />
          {[
            { y: 112, code: 'CR 2081', amt: '+4,200' },
            { y: 150, code: 'CR 2082', amt: '+1,850' },
            { y: 188, code: 'CR 2083', amt: '+920' },
          ].map((r) => (
            <g key={r.code}>
              <MonoText x={426} y={r.y} fill={SLATE} size={10}>
                {r.code}
              </MonoText>
              <MonoText x={584} y={r.y} fill={accent} size={10} anchor="end">
                {r.amt}
              </MonoText>
              <rect x={426} y={r.y + 8} width={158} height={6} rx={3} fill={INK} fillOpacity="0.06" />
              <rect x={426} y={r.y + 8} width={92} height={6} rx={3} fill={accent} fillOpacity="0.75" />
            </g>
          ))}

          {/* Connectors through central ACID LOCK */}
          <line x1={232} y1={149} x2={264} y2={149} stroke={accent} strokeWidth="1.75" />
          <line x1={376} y1={149} x2={408} y2={149} stroke={accent} strokeWidth="1.75" />
          <line x1={320} y1={212} x2={320} y2={268} stroke={INK} strokeOpacity="0.35" strokeWidth="1.75" strokeDasharray="4 3" />

          {/* Center: ACID LOCK Gate */}
          <CardSurface x={264} y={86} w={112} h={126} rx={12} stroke={accent} strokeOpacity={0.45} />
          <rect x={298} y={128} width={44} height={34} rx={6} fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.75" />
          <path d="M308 128V118C308 111.373 313.373 106 320 106C326.627 106 332 111.373 332 118V128" stroke={accent} strokeWidth="1.75" strokeLinecap="round" />
          <circle cx={320} cy={145} r={3.5} fill={accent} />
          <MonoText x={320} y={188} fill={INK} size={10} anchor="middle">
            ACID LOCK
          </MonoText>

          {/* Bottom: Hash-Verified Audit Trail */}
          <CardSurface x={38} y={268} w={564} h={72} rx={12} />
          <MonoText x={58} y={294} fill={SLATE} size={10}>
            AUDIT TRAIL · IMMUTABLE COMMIT LOG
          </MonoText>
          <MonoText x={58} y={320} fill={INK} size={11}>
            TX-9401  →  0x8f2a9c4e  →  BALANCED (Δ 0.00)
          </MonoText>
          <rect x={496} y={298} width={86} height={22} rx={5} fill={accent} fillOpacity="0.12" />
          <MonoText x={539} y={313} fill={accent} size={10} anchor="middle">
            HASH OK
          </MonoText>
        </svg>
      );
    }

    /* 7. DocuMind RAG Assistant — Cobalt */
    case 'nlp': {
      const accent = HUE.cobalt;
      return (
        <svg
          viewBox="0 0 640 380"
          fill="none"
          role="img"
          aria-label={`${title} RAG vector retrieval and citation schematic`}
        >
          <rect width="640" height="380" fill={CANVAS} />
          <DraftingGrid width={640} height={380} step={32} />

          {/* Left: Stacked Source PDF Chunk Cards */}
          <CardSurface x={36} y={86} w={132} h={168} rx={10} fill={CANVAS} />
          <CardSurface x={48} y={66} w={132} h={168} rx={10} fill={WHITE} />
          <MonoText x={62} y={90} fill={INK} size={10}>
            PDF CHUNKS
          </MonoText>
          <rect x={62} y={104} width={96} height={7} rx={3} fill={INK} fillOpacity="0.15" />
          <rect x={62} y={118} width={104} height={18} rx={4} fill={accent} fillOpacity="0.14" stroke={accent} strokeOpacity="0.35" />
          <rect x={62} y={144} width={88} height={7} rx={3} fill={INK} fillOpacity="0.15" />
          <rect x={62} y={158} width={100} height={7} rx={3} fill={INK} fillOpacity="0.12" />
          <rect x={62} y={174} width={104} height={18} rx={4} fill={accent} fillOpacity="0.14" stroke={accent} strokeOpacity="0.35" />
          <MonoText x={62} y={218} fill={SLATE} size={9}>
            512 TOKENS
          </MonoText>

          {/* Connector: Chunks -> Vector Space */}
          <path d="M180 150H214" stroke={accent} strokeWidth="1.75" />
          <circle cx={214} cy={150} r={3.5} fill={accent} />

          {/* Center: Vector Embedding Scatter Cluster (k-NN) */}
          <CardSurface x={214} y={54} w={184} h={244} rx={12} />
          <MonoText x={232} y={78} fill={INK} size={10}>
            VECTOR SPACE
          </MonoText>
          <rect x={314} y={64} width={68} height={20} rx={5} fill={accent} fillOpacity="0.12" />
          <MonoText x={348} y={78} fill={accent} size={10} anchor="middle">
            RAG TOP-K
          </MonoText>

          {/* Coordinate axes */}
          <line x1={232} y1={186} x2={380} y2={186} stroke={INK} strokeOpacity="0.08" />
          <line x1={306} y1={96} x2={306} y2={276} stroke={INK} strokeOpacity="0.08" />

          {/* Background neutral points */}
          {[
            [248, 122],
            [262, 232],
            [284, 250],
            [354, 240],
            [366, 128],
            [246, 198],
            [348, 214],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={3.5} fill={SLATE} fillOpacity="0.35" />
          ))}

          {/* k-NN similarity radius & top-k cluster */}
          <circle cx={312} cy={164} r={44} fill={accent} fillOpacity="0.08" stroke={accent} strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="4 4" />
          <line x1={312} y1={164} x2={292} y2={146} stroke={accent} strokeWidth="1.5" />
          <line x1={312} y1={164} x2={334} y2={150} stroke={accent} strokeWidth="1.5" />
          <line x1={312} y1={164} x2={322} y2={192} stroke={accent} strokeWidth="1.5" />

          <circle cx={292} cy={146} r={4.5} fill={accent} />
          <circle cx={334} cy={150} r={4.5} fill={accent} />
          <circle cx={322} cy={192} r={4.5} fill={accent} />
          <circle cx={312} cy={164} r={5.5} fill={WHITE} stroke={INK} strokeWidth="2" />

          <MonoText x={232} y={282} fill={SLATE} size={9}>
            COSINE SIM · k=3
          </MonoText>

          {/* Semantic retrieval rays into citation card */}
          <path d="M398 150H432" stroke={accent} strokeWidth="1.75" />
          <path d="M398 186H432" stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 3" />

          {/* Right: Citation-Grounded Response Card */}
          <CardSurface x={432} y={76} w={172} h={200} rx={12} />
          <MonoText x={450} y={102} fill={INK} size={10}>
            GROUNDED ANSWER
          </MonoText>
          <rect x={450} y={120} width={132} height={8} rx={3} fill={INK} fillOpacity="0.72" />
          <rect x={450} y={136} width={118} height={8} rx={3} fill={INK} fillOpacity="0.22" />
          <rect x={450} y={152} width={126} height={8} rx={3} fill={INK} fillOpacity="0.22" />
          <rect x={450} y={168} width={96} height={8} rx={3} fill={INK} fillOpacity="0.22" />

          <line x1={450} y1={196} x2={586} y2={196} stroke={INK} strokeOpacity="0.1" />
          <MonoText x={450} y={218} fill={SLATE} size={9}>
            SOURCES
          </MonoText>
          <rect x={450} y={230} width={34} height={22} rx={5} fill={accent} fillOpacity="0.12" stroke={accent} strokeOpacity="0.4" />
          <MonoText x={467} y={245} fill={accent} size={10} anchor="middle">
            [1]
          </MonoText>
          <rect x={492} y={230} width={34} height={22} rx={5} fill={accent} fillOpacity="0.12" stroke={accent} strokeOpacity="0.4" />
          <MonoText x={509} y={245} fill={accent} size={10} anchor="middle">
            [2]
          </MonoText>
        </svg>
      );
    }

    /* 8. CarePulse Mobile Triage — Mint */
    case 'mobile': {
      const accent = HUE.mint;
      return (
        <svg
          viewBox="0 0 640 380"
          fill="none"
          role="img"
          aria-label={`${title} mobile triage and offline sync schematic`}
        >
          <rect width="640" height="380" fill={CANVAS} />
          <DraftingGrid width={640} height={380} step={32} />

          {/* Left: Clean Minimal Mobile Chassis */}
          <CardSurface x={62} y={32} w={206} h={316} rx={24} stroke={INK} strokeOpacity={0.28} />
          {/* Speaker notch */}
          <rect x={138} y={44} width={54} height={5} rx={2.5} fill={INK} fillOpacity="0.2" />

          <MonoText x={82} y={74} fill={INK} size={10}>
            TRIAGE QUEUE
          </MonoText>
          <circle cx={244} cy={70} r={4} fill={accent} />

          {/* Priority Queue Rows */}
          {[
            { y: 90, code: 'P1 · URGENT', bar: 124, highlight: true },
            { y: 158, code: 'P2 · REVIEW', bar: 96, highlight: false },
            { y: 226, code: 'P3 · ROUTINE', bar: 76, highlight: false },
          ].map((item) => (
            <g key={item.code}>
              <rect
                x={80}
                y={item.y}
                width={170}
                height={54}
                rx={10}
                fill={item.highlight ? accent : CANVAS}
                fillOpacity={item.highlight ? 0.1 : 1}
                stroke={item.highlight ? accent : INK}
                strokeOpacity={item.highlight ? 0.4 : 0.1}
              />
              <MonoText x={94} y={item.y + 22} fill={item.highlight ? accent : INK} size={10}>
                {item.code}
              </MonoText>
              <rect x={94} y={item.y + 32} width={140} height={7} rx={3.5} fill={INK} fillOpacity="0.08" />
              <rect
                x={94}
                y={item.y + 32}
                width={item.bar}
                height={7}
                rx={3.5}
                fill={item.highlight ? accent : SLATE}
                fillOpacity={item.highlight ? 0.85 : 0.4}
              />
            </g>
          ))}

          {/* Bottom app nav indicator */}
          <rect x={130} y={330} width={70} height={4} rx={2} fill={INK} fillOpacity="0.22" />

          {/* Connectors to right cards */}
          <path d="M268 122H318" stroke={accent} strokeWidth="1.75" />
          <path d="M268 276H318" stroke={INK} strokeOpacity="0.35" strokeWidth="1.75" strokeDasharray="4 3" />

          {/* Right-Top: Smooth ECG / Vitals Waveform Card */}
          <CardSurface x={318} y={50} w={278} h={150} rx={12} />
          <MonoText x={338} y={76} fill={SLATE} size={10}>
            VITALS TELEMETRY
          </MonoText>
          <MonoText x={576} y={76} fill={accent} size={11} anchor="end">
            72 BPM
          </MonoText>
          <line x1={338} y1={142} x2={576} y2={142} stroke={INK} strokeOpacity="0.08" />
          {/* Crisp ECG waveform */}
          <path
            d="M338 142 H374 L384 130 L394 142 H412 L422 102 L434 168 L444 142 H466 L478 128 L490 142 H516 L526 108 L538 164 L548 142 H576"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={576} cy={142} r={3.5} fill={accent} />

          {/* Right-Bottom: Offline-Sync Local Queue Indicator */}
          <CardSurface x={318} y={224} w={278} h={108} rx={12} />
          <MonoText x={338} y={250} fill={INK} size={10}>
            OFFLINE-FIRST ENGINE
          </MonoText>
          <rect x={338} y={268} width={96} height={36} rx={8} fill={CANVAS} stroke={INK} strokeOpacity="0.14" />
          <MonoText x={386} y={290} fill={INK} size={10} anchor="middle">
            SQLite
          </MonoText>
          <path d="M442 286H478" stroke={accent} strokeWidth="1.75" />
          <path d="M472 280L479 286L472 292" stroke={accent} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <rect x={486} y={268} width={90} height={36} rx={8} fill={accent} fillOpacity="0.12" stroke={accent} strokeOpacity="0.4" />
          <MonoText x={531} y={290} fill={accent} size={10} anchor="middle">
            SYNC OK
          </MonoText>
        </svg>
      );
    }

    /* 9. PipelineWatch CI/CD Sandbox — Amber */
    case 'devops': {
      const accent = HUE.amber;
      const stages = [
        { x: 40, label: 'BUILD', meta: 'v2.4.1', active: false },
        { x: 186, label: 'SCAN', meta: 'CVE 0', active: false },
        { x: 332, label: 'CANARY', meta: '10% TRF', active: true },
        { x: 478, label: 'PROD', meta: 'LIVE', active: false },
      ];
      return (
        <svg
          viewBox="0 0 640 380"
          fill="none"
          role="img"
          aria-label={`${title} 4-stage CI/CD pipeline and rollback architecture`}
        >
          <rect width="640" height="380" fill={CANVAS} />
          <DraftingGrid width={640} height={380} step={32} />

          {/* Header annotation */}
          <rect x={40} y={42} width={76} height={20} rx={5} fill={accent} fillOpacity="0.12" />
          <MonoText x={78} y={56} fill={accent} size={10} anchor="middle">
            CI → CD
          </MonoText>
          <MonoText x={130} y={56} fill={SLATE} size={10}>
            RELEASE PIPELINE RAIL
          </MonoText>

          {/* Horizontal rail connectors */}
          <line x1={162} y1={134} x2={186} y2={134} stroke={INK} strokeOpacity="0.35" strokeWidth="1.75" />
          <line x1={308} y1={134} x2={332} y2={134} stroke={accent} strokeWidth="1.75" />
          <line x1={454} y1={134} x2={478} y2={134} stroke={INK} strokeOpacity="0.35" strokeWidth="1.75" />

          {/* 4-Stage Pipeline Cards */}
          {stages.map((st) => (
            <g key={st.label}>
              <CardSurface
                x={st.x}
                y={84}
                w={122}
                h={100}
                rx={12}
                stroke={st.active ? accent : INK}
                strokeOpacity={st.active ? 0.55 : 0.12}
              />
              <circle
                cx={st.x + 20}
                cy={108}
                r={4}
                fill={st.active ? accent : INK}
                fillOpacity={st.active ? 1 : 0.35}
              />
              <MonoText x={st.x + 32} y={112} fill={INK} size={11}>
                {st.label}
              </MonoText>
              <line x1={st.x + 16} y1={128} x2={st.x + 106} y2={128} stroke={INK} strokeOpacity="0.08" />
              <MonoText x={st.x + 16} y={154} fill={st.active ? accent : SLATE} size={10}>
                {st.meta}
              </MonoText>
              <rect x={st.x + 16} y={164} width={90} height={6} rx={3} fill={INK} fillOpacity="0.07" />
              <rect
                x={st.x + 16}
                y={164}
                width={st.active ? 64 : 90}
                height={6}
                rx={3}
                fill={st.active ? accent : INK}
                fillOpacity={st.active ? 0.85 : 0.25}
              />
            </g>
          ))}

          {/* Layered Docker Container Planes */}
          <CardSurface x={40} y={248} w={216} h={84} rx={12} />
          <MonoText x={58} y={272} fill={SLATE} size={10}>
            CONTAINER LAYERS
          </MonoText>
          <rect x={58} y={284} width={180} height={12} rx={3} fill={INK} fillOpacity="0.08" />
          <rect x={58} y={300} width={180} height={12} rx={3} fill={accent} fillOpacity="0.16" stroke={accent} strokeOpacity="0.35" />
          <MonoText x={148} y={310} fill={accent} size={9} anchor="middle">
            OCI IMAGE · IMMUTABLE
          </MonoText>

          {/* Clean Rollback Branch Path from Canary -> Build */}
          <path
            d="M393 184 V288 H274"
            stroke={accent}
            strokeWidth="1.75"
            strokeDasharray="5 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M282 282 L273 288 L282 294" stroke={accent} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />

          {/* Rollback Gate Card */}
          <CardSurface x={418} y={248} w={182} h={84} rx={12} stroke={accent} strokeOpacity={0.35} />
          <MonoText x={436} y={274} fill={accent} size={10}>
            ROLLBACK GUARD
          </MonoText>
          <MonoText x={436} y={298} fill={INK} size={11}>
            ERR &lt; 0.2% · PASS
          </MonoText>
          <MonoText x={436} y={316} fill={SLATE} size={9}>
            AUTO-REVERT ARMED
          </MonoText>
        </svg>
      );
    }

    /* 10. CertChain Academic Verifier — Coral */
    case 'chain':
    default: {
      const accent = HUE.coral;
      return (
        <svg
          viewBox="0 0 640 380"
          fill="none"
          role="img"
          aria-label={`${title} Merkle proof tree and SHA-256 credential schematic`}
        >
          <rect width="640" height="380" fill={CANVAS} />
          <DraftingGrid width={640} height={380} step={32} />

          {/* Left: Minimalist Academic Credential Card */}
          <CardSurface x={38} y={66} w={214} h={248} rx={14} />
          <MonoText x={58} y={94} fill={SLATE} size={10}>
            ACADEMIC CREDENTIAL
          </MonoText>
          <line x1={58} y1={108} x2={232} y2={108} stroke={INK} strokeOpacity="0.1" />

          {/* Credential structured lines */}
          <rect x={58} y={126} width={144} height={11} rx={3} fill={INK} fillOpacity="0.82" />
          <rect x={58} y={146} width={116} height={8} rx={3} fill={INK} fillOpacity="0.18" />
          <rect x={58} y={162} width={132} height={8} rx={3} fill={INK} fillOpacity="0.14" />

          {/* Institutional seal ring */}
          <circle cx={92} cy={222} r={24} fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.5" />
          <circle cx={92} cy={222} r={14} stroke={accent} strokeOpacity="0.5" strokeWidth="1" strokeDasharray="3 2" />
          <path d="M86 222L90 226L99 217" stroke={accent} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />

          <MonoText x={128} y={218} fill={INK} size={10}>
            LEAF HASH
          </MonoText>
          <MonoText x={128} y={234} fill={SLATE} size={9}>
            0x4b9e...21f
          </MonoText>

          <rect x={58} y={268} width={174} height={26} rx={6} fill={CANVAS} stroke={INK} strokeOpacity="0.1" />
          <MonoText x={145} y={285} fill={INK} size={10} anchor="middle">
            SIGNED · ISSUER KEY
          </MonoText>

          {/* Connector from credential to Merkle leaf */}
          <path d="M252 276H298" stroke={accent} strokeWidth="1.75" />

          {/* Right: Merkle Proof Tree */}
          <CardSurface x={286} y={48} w={316} h={284} rx={14} />
          <MonoText x={306} y={74} fill={SLATE} size={10}>
            MERKLE PROOF TREE
          </MonoText>

          {/* Verified SHA-256 Root Seal */}
          <rect x={378} y={92} width={132} height={36} rx={8} fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.5" />
          <MonoText x={444} y={114} fill={accent} size={11} anchor="middle">
            SHA-256 ROOT
          </MonoText>

          {/* Tree edges: Root -> Level 1 */}
          <path d="M444 128V152H374V176" stroke={accent} strokeWidth="1.75" />
          <path d="M444 128V152H514V176" stroke={INK} strokeOpacity="0.22" strokeWidth="1.5" />

          {/* Level 1 Hash Nodes */}
          <rect x={334} y={176} width={80} height={30} rx={7} fill={WHITE} stroke={accent} strokeWidth="1.5" />
          <MonoText x={374} y={195} fill={INK} size={10} anchor="middle">
            H(A+B)
          </MonoText>
          <rect x={474} y={176} width={80} height={30} rx={7} fill={CANVAS} stroke={INK} strokeOpacity="0.16" />
          <MonoText x={514} y={195} fill={SLATE} size={10} anchor="middle">
            H(C+D)
          </MonoText>

          {/* Tree edges: Level 1 -> Leaves */}
          <path d="M374 206V232H334V258" stroke={accent} strokeWidth="1.75" />
          <path d="M374 206V232H414V258" stroke={INK} strokeOpacity="0.22" strokeWidth="1.5" />
          <path d="M514 206V232H474V258" stroke={INK} strokeOpacity="0.22" strokeWidth="1.5" />
          <path d="M514 206V232H554V258" stroke={INK} strokeOpacity="0.22" strokeWidth="1.5" />

          {/* 4 Leaf Nodes */}
          {[
            { x: 308, label: 'H(A)', active: true },
            { x: 388, label: 'H(B)', active: false },
            { x: 448, label: 'H(C)', active: false },
            { x: 528, label: 'H(D)', active: false },
          ].map((leaf) => (
            <g key={leaf.label}>
              <rect
                x={leaf.x}
                y={258}
                width={52}
                height={30}
                rx={6}
                fill={leaf.active ? accent : CANVAS}
                fillOpacity={leaf.active ? 0.14 : 1}
                stroke={leaf.active ? accent : INK}
                strokeOpacity={leaf.active ? 1 : 0.16}
                strokeWidth="1.5"
              />
              <MonoText x={leaf.x + 26} y={277} fill={leaf.active ? accent : SLATE} size={10} anchor="middle">
                {leaf.label}
              </MonoText>
            </g>
          ))}
        </svg>
      );
    }
  }
}

export function ProjectArtwork({ artworkKey, title, compact = false }: ProjectArtworkProps) {
  return (
    <div className={`poster-art poster-art--svg${compact ? ' poster-art--compact' : ''}`}>
      {renderProjectSvg(artworkKey, title)}
    </div>
  );
}

export function CourseArtwork({ artworkKey, title }: CourseArtworkProps) {
  switch (artworkKey) {
    /* 1. Python — Django ORM & REST Request/Response Pipeline */
    case 'python': {
      const accent = HUE.cobalt;
      return (
        <svg viewBox="0 0 360 240" fill="none" role="img" aria-label={`${title} Django ORM and REST pipeline schematic`}>
          <rect width="360" height="240" fill={CANVAS} />
          <DraftingGrid width={360} height={240} step={24} />

          {/* Left: REST Request Card */}
          <CardSurface x={22} y={56} w={92} h={124} rx={10} />
          <rect x={32} y={68} width={52} height={18} rx={4} fill={accent} fillOpacity="0.12" />
          <MonoText x={58} y={80} fill={accent} size={9} anchor="middle">
            GET /API
          </MonoText>
          <rect x={32} y={98} width={70} height={7} rx={3} fill={INK} fillOpacity="0.18" />
          <rect x={32} y={112} width={56} height={7} rx={3} fill={INK} fillOpacity="0.12" />
          <rect x={32} y={142} width={72} height={22} rx={5} fill={CANVAS} stroke={INK} strokeOpacity="0.12" />
          <MonoText x={68} y={156} fill={INK} size={9} anchor="middle">
            200 OK
          </MonoText>

          {/* Center: Django ORM Node */}
          <line x1={114} y1={118} x2={138} y2={118} stroke={accent} strokeWidth="1.5" />
          <CardSurface x={138} y={66} w={84} h={104} rx={10} stroke={accent} strokeOpacity={0.45} />
          <MonoText x={180} y={92} fill={INK} size={9} anchor="middle">
            DJANGO
          </MonoText>
          <MonoText x={180} y={108} fill={accent} size={9} anchor="middle">
            ORM
          </MonoText>
          <rect x={152} y={124} width={56} height={8} rx={3} fill={accent} fillOpacity="0.18" />
          <rect x={152} y={138} width={44} height={8} rx={3} fill={INK} fillOpacity="0.12" />

          {/* Right: SQL / Postgres Plane */}
          <line x1={222} y1={118} x2={246} y2={118} stroke={accent} strokeWidth="1.5" />
          <CardSurface x={246} y={56} w={92} h={124} rx={10} />
          <MonoText x={292} y={80} fill={SLATE} size={9} anchor="middle">
            MODELS
          </MonoText>
          {[98, 120, 142].map((y, idx) => (
            <g key={y}>
              <rect x={258} y={y} width={68} height={14} rx={4} fill={idx === 0 ? accent : CANVAS} fillOpacity={idx === 0 ? 0.14 : 1} stroke={INK} strokeOpacity="0.12" />
            </g>
          ))}
        </svg>
      );
    }

    /* 2. MERN — React Component Tree -> Express API -> MongoDB Document Plane */
    case 'mern': {
      const accent = HUE.mint;
      return (
        <svg viewBox="0 0 360 240" fill="none" role="img" aria-label={`${title} MERN full-stack architecture schematic`}>
          <rect width="360" height="240" fill={CANVAS} />
          <DraftingGrid width={360} height={240} step={24} />

          {/* React Component Tree */}
          <CardSurface x={22} y={48} w={96} h={144} rx={10} />
          <MonoText x={70} y={70} fill={accent} size={9} anchor="middle">
            REACT UI
          </MonoText>
          <rect x={48} y={84} width={44} height={20} rx={5} fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.25" />
          <path d="M70 104V124H46V138 M70 124H94V138" stroke={INK} strokeOpacity="0.3" strokeWidth="1.25" />
          <rect x={32} y={138} width={28} height={20} rx={4} fill={CANVAS} stroke={INK} strokeOpacity="0.16" />
          <rect x={80} y={138} width={28} height={20} rx={4} fill={CANVAS} stroke={INK} strokeOpacity="0.16" />

          {/* Express API */}
          <line x1={118} y1={120} x2={140} y2={120} stroke={accent} strokeWidth="1.5" />
          <CardSurface x={140} y={72} w={80} h={96} rx={10} stroke={accent} strokeOpacity={0.45} />
          <MonoText x={180} y={102} fill={INK} size={9} anchor="middle">
            EXPRESS
          </MonoText>
          <MonoText x={180} y={118} fill={accent} size={9} anchor="middle">
            REST API
          </MonoText>
          <circle cx={180} cy={142} r={8} fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.5" />

          {/* MongoDB Document Plane */}
          <line x1={220} y1={120} x2={242} y2={120} stroke={accent} strokeWidth="1.5" />
          <CardSurface x={242} y={48} w={96} h={144} rx={10} />
          <MonoText x={290} y={70} fill={SLATE} size={9} anchor="middle">
            MONGODB
          </MonoText>
          <rect x={256} y={86} width={68} height={86} rx={6} fill={CANVAS} stroke={INK} strokeOpacity="0.12" />
          <MonoText x={264} y={104} fill={accent} size={9}>
            {'{ _id }'}
          </MonoText>
          <rect x={264} y={114} width={48} height={6} rx={3} fill={INK} fillOpacity="0.18" />
          <rect x={264} y={128} width={40} height={6} rx={3} fill={INK} fillOpacity="0.14" />
          <rect x={264} y={142} width={52} height={6} rx={3} fill={accent} fillOpacity="0.35" />
        </svg>
      );
    }

    /* 3. Java — Spring Boot Layered Service / Repository / PostgreSQL */
    case 'java': {
      const accent = HUE.amber;
      return (
        <svg viewBox="0 0 360 240" fill="none" role="img" aria-label={`${title} Spring Boot layered architecture schematic`}>
          <rect width="360" height="240" fill={CANVAS} />
          <DraftingGrid width={360} height={240} step={24} />

          {/* 3-tier stepped architectural layers */}
          <CardSurface x={44} y={32} w={272} h={42} rx={9} />
          <circle cx={64} cy={53} r={4} fill={accent} />
          <MonoText x={78} y={57} fill={INK} size={10}>
            CONTROLLER · @RestController
          </MonoText>

          <line x1={180} y1={74} x2={180} y2={94} stroke={accent} strokeWidth="1.5" />

          <CardSurface x={44} y={94} w={272} h={42} rx={9} stroke={accent} strokeOpacity={0.45} />
          <circle cx={64} cy={115} r={4} fill={accent} />
          <MonoText x={78} y={119} fill={INK} size={10}>
            SERVICE · BUSINESS LOGIC
          </MonoText>

          <line x1={180} y1={136} x2={180} y2={156} stroke={accent} strokeWidth="1.5" />

          <CardSurface x={44} y={156} w={272} h={48} rx={9} />
          <rect x={60} y={170} width={92} height={20} rx={5} fill={accent} fillOpacity="0.12" />
          <MonoText x={106} y={183} fill={accent} size={9} anchor="middle">
            JPA REPO
          </MonoText>
          <MonoText x={300} y={183} fill={SLATE} size={9} anchor="end">
            POSTGRESQL
          </MonoText>
        </svg>
      );
    }

    /* 4. AI — Dataset Tensor -> Neural Layer Graph -> FastAPI Inference */
    case 'ai': {
      const accent = HUE.iris;
      return (
        <svg viewBox="0 0 360 240" fill="none" role="img" aria-label={`${title} tensor to neural inference schematic`}>
          <rect width="360" height="240" fill={CANVAS} />
          <DraftingGrid width={360} height={240} step={24} />

          {/* Dataset Tensor Matrix */}
          <CardSurface x={22} y={58} w={76} h={124} rx={10} />
          <MonoText x={60} y={78} fill={SLATE} size={9} anchor="middle">
            TENSOR
          </MonoText>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={34 + c * 18}
                y={94 + r * 20}
                width={14}
                height={14}
                rx={3}
                fill={r === c ? accent : INK}
                fillOpacity={r === c ? 0.28 : 0.08}
              />
            )),
          )}

          {/* Neural Layer Graph */}
          <line x1={98} y1={120} x2={122} y2={120} stroke={accent} strokeWidth="1.5" />
          <CardSurface x={122} y={44} w={116} h={152} rx={10} />
          <MonoText x={180} y={66} fill={INK} size={9} anchor="middle">
            NEURAL NET
          </MonoText>
          {/* Edges */}
          {[96, 128, 160].map((y1) =>
            [110, 146].map((y2) => (
              <line key={`${y1}-${y2}`} x1={146} y1={y1} x2={182} y2={y2} stroke={INK} strokeOpacity="0.16" strokeWidth="1.25" />
            )),
          )}
          {[110, 146].map((y1) => (
            <line key={y1} x1={182} y1={y1} x2={214} y2={128} stroke={accent} strokeWidth="1.5" />
          ))}
          {[96, 128, 160].map((y) => (
            <circle key={y} cx={146} cy={y} r={5} fill={WHITE} stroke={INK} strokeOpacity="0.4" strokeWidth="1.5" />
          ))}
          {[110, 146].map((y) => (
            <circle key={y} cx={182} cy={y} r={5} fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.5" />
          ))}
          <circle cx={214} cy={128} r={6} fill={accent} />

          {/* FastAPI Inference Endpoint */}
          <line x1={238} y1={120} x2={260} y2={120} stroke={accent} strokeWidth="1.5" />
          <CardSurface x={260} y={66} w={78} h={108} rx={10} stroke={accent} strokeOpacity={0.45} />
          <MonoText x={299} y={96} fill={accent} size={9} anchor="middle">
            FASTAPI
          </MonoText>
          <MonoText x={299} y={114} fill={INK} size={9} anchor="middle">
            /PREDICT
          </MonoText>
          <rect x={274} y={132} width={50} height={18} rx={4} fill={accent} fillOpacity="0.12" />
          <MonoText x={299} y={144} fill={accent} size={9} anchor="middle">
            14ms
          </MonoText>
        </svg>
      );
    }

    /* 5. Security — Packet Capture Waveform -> OWASP Gate -> SIEM Feed */
    case 'security': {
      const accent = HUE.coral;
      return (
        <svg viewBox="0 0 360 240" fill="none" role="img" aria-label={`${title} OWASP inspection and SIEM schematic`}>
          <rect width="360" height="240" fill={CANVAS} />
          <DraftingGrid width={360} height={240} step={24} />

          {/* Packet capture waveform */}
          <CardSurface x={22} y={56} w={106} h={128} rx={10} />
          <MonoText x={34} y={78} fill={SLATE} size={9}>
            PCAP STREAM
          </MonoText>
          <path
            d="M34 130 H50 L58 106 L66 146 L74 118 L82 130 H96 L104 114 L112 130"
            stroke={accent}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* OWASP Filter Gate */}
          <line x1={128} y1={120} x2={150} y2={120} stroke={accent} strokeWidth="1.5" />
          <CardSurface x={150} y={68} w={72} h={104} rx={10} stroke={accent} strokeOpacity={0.5} />
          <MonoText x={186} y={102} fill={accent} size={9} anchor="middle">
            OWASP
          </MonoText>
          <MonoText x={186} y={118} fill={INK} size={9} anchor="middle">
            FILTER
          </MonoText>
          <circle cx={186} cy={144} r={7} fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.5" />

          {/* SIEM Log Feed */}
          <line x1={222} y1={120} x2={244} y2={120} stroke={INK} strokeOpacity="0.35" strokeWidth="1.5" />
          <CardSurface x={244} y={56} w={94} h={128} rx={10} />
          <MonoText x={256} y={78} fill={INK} size={9}>
            SIEM LOGS
          </MonoText>
          {[96, 118, 140, 160].map((y, i) => (
            <rect
              key={y}
              x={256}
              y={y}
              width={i === 1 ? 66 : 54}
              height={8}
              rx={3}
              fill={i === 1 ? accent : INK}
              fillOpacity={i === 1 ? 0.25 : 0.12}
            />
          ))}
        </svg>
      );
    }

    /* 6. Cloud — Docker Container Stack -> Nginx Proxy -> CI/CD Deploy */
    case 'cloud': {
      const accent = HUE.cobalt;
      return (
        <svg viewBox="0 0 360 240" fill="none" role="img" aria-label={`${title} Docker, Nginx and CI/CD schematic`}>
          <rect width="360" height="240" fill={CANVAS} />
          <DraftingGrid width={360} height={240} step={24} />

          {/* Docker Container Stack */}
          <CardSurface x={22} y={48} w={104} h={144} rx={10} />
          <MonoText x={36} y={70} fill={INK} size={9}>
            DOCKER
          </MonoText>
          {[84, 114, 144].map((y, i) => (
            <g key={y}>
              <rect
                x={36}
                y={y}
                width={76}
                height={22}
                rx={5}
                fill={i === 0 ? accent : CANVAS}
                fillOpacity={i === 0 ? 0.14 : 1}
                stroke={i === 0 ? accent : INK}
                strokeOpacity={i === 0 ? 0.45 : 0.14}
              />
              <MonoText x={74} y={y + 14} fill={i === 0 ? accent : SLATE} size={8} anchor="middle">
                {`POD-0${i + 1}`}
              </MonoText>
            </g>
          ))}

          {/* Nginx Reverse Proxy */}
          <line x1={126} y1={120} x2={150} y2={120} stroke={accent} strokeWidth="1.5" />
          <CardSurface x={150} y={72} w={76} h={96} rx={10} stroke={accent} strokeOpacity={0.45} />
          <MonoText x={188} y={108} fill={accent} size={9} anchor="middle">
            NGINX
          </MonoText>
          <MonoText x={188} y={124} fill={SLATE} size={8} anchor="middle">
            PROXY
          </MonoText>
          <circle cx={188} cy={146} r={4} fill={accent} />

          {/* CI/CD Deploy Arrow -> Live Endpoint */}
          <line x1={226} y1={120} x2={252} y2={120} stroke={accent} strokeWidth="1.5" />
          <path d="M246 115L253 120L246 125" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <CardSurface x={254} y={64} w={84} h={112} rx={10} />
          <MonoText x={296} y={92} fill={SLATE} size={9} anchor="middle">
            DEPLOY
          </MonoText>
          <rect x={268} y={108} width={56} height={22} rx={5} fill={accent} fillOpacity="0.12" />
          <MonoText x={296} y={122} fill={accent} size={9} anchor="middle">
            CI / CD
          </MonoText>
          <MonoText x={296} y={154} fill={INK} size={9} anchor="middle">
            ● LIVE
          </MonoText>
        </svg>
      );
    }

    /* 7. Mobile — Cross-Platform iOS/Android Shared State & Offline Store */
    case 'mobile': {
      const accent = HUE.mint;
      return (
        <svg viewBox="0 0 360 240" fill="none" role="img" aria-label={`${title} cross-platform mobile shared state schematic`}>
          <rect width="360" height="240" fill={CANVAS} />
          <DraftingGrid width={360} height={240} step={24} />

          {/* iOS Frame */}
          <CardSurface x={30} y={36} w={88} h={168} rx={16} stroke={INK} strokeOpacity={0.25} />
          <MonoText x={74} y={60} fill={INK} size={9} anchor="middle">
            iOS
          </MonoText>
          <rect x={42} y={72} width={64} height={36} rx={6} fill={accent} fillOpacity="0.12" stroke={accent} strokeOpacity="0.35" />
          <rect x={42} y={118} width={64} height={22} rx={5} fill={CANVAS} stroke={INK} strokeOpacity="0.1" />
          <rect x={42} y={148} width={64} height={22} rx={5} fill={CANVAS} stroke={INK} strokeOpacity="0.1" />

          {/* Shared State & Offline Store */}
          <line x1={118} y1={120} x2={138} y2={120} stroke={accent} strokeWidth="1.5" />
          <line x1={222} y1={120} x2={242} y2={120} stroke={accent} strokeWidth="1.5" />
          <CardSurface x={138} y={68} w={84} h={104} rx={10} stroke={accent} strokeOpacity={0.5} />
          <MonoText x={180} y={100} fill={accent} size={9} anchor="middle">
            SHARED
          </MonoText>
          <MonoText x={180} y={116} fill={INK} size={9} anchor="middle">
            STATE
          </MonoText>
          <rect x={152} y={132} width={56} height={20} rx={5} fill={accent} fillOpacity="0.12" />
          <MonoText x={180} y={145} fill={accent} size={8} anchor="middle">
            OFFLINE
          </MonoText>

          {/* Android Frame */}
          <CardSurface x={242} y={36} w={88} h={168} rx={14} stroke={INK} strokeOpacity={0.25} />
          <MonoText x={286} y={60} fill={INK} size={9} anchor="middle">
            ANDROID
          </MonoText>
          <rect x={254} y={72} width={64} height={36} rx={6} fill={accent} fillOpacity="0.12" stroke={accent} strokeOpacity="0.35" />
          <rect x={254} y={118} width={64} height={22} rx={5} fill={CANVAS} stroke={INK} strokeOpacity="0.1" />
          <rect x={254} y={148} width={64} height={22} rx={5} fill={CANVAS} stroke={INK} strokeOpacity="0.1" />
        </svg>
      );
    }

    /* 8. UI/UX — 4px/8px Design Grid, Token Swatch Strip & Interactive Component Frame */
    case 'uiux':
    default: {
      const accent = HUE.iris;
      return (
        <svg viewBox="0 0 360 240" fill="none" role="img" aria-label={`${title} design system grid and token schematic`}>
          <rect width="360" height="240" fill={CANVAS} />
          <DraftingGrid width={360} height={240} step={24} />

          {/* Left: Interactive Component Frame with spacing callouts */}
          <CardSurface x={28} y={36} w={194} h={168} rx={12} />
          <MonoText x={44} y={58} fill={SLATE} size={9}>
            8PX GRID · COMPONENT
          </MonoText>
          {/* Spacing callout guides */}
          <rect x={44} y={72} width={162} height={74} rx={8} fill={CANVAS} stroke={accent} strokeOpacity="0.4" strokeDasharray="3 3" />
          <rect x={58} y={86} width={134} height={46} rx={6} fill={WHITE} stroke={INK} strokeOpacity="0.15" />
          <rect x={70} y={98} width={68} height={8} rx={3} fill={INK} fillOpacity="0.75" />
          <rect x={70} y={112} width={96} height={6} rx={3} fill={INK} fillOpacity="0.18" />
          <MonoText x={44} y={168} fill={accent} size={9}>
            PADDING 16PX · R=8
          </MonoText>
          <rect x={44} y={178} width={72} height={14} rx={4} fill={accent} fillOpacity="0.88" />

          {/* Right: Token Swatch Strip */}
          <CardSurface x={242} y={36} w={90} h={168} rx={12} />
          <MonoText x={256} y={58} fill={SLATE} size={9}>
            TOKENS
          </MonoText>
          {[
            { y: 72, fill: INK, op: 1, label: 'INK' },
            { y: 102, fill: accent, op: 1, label: 'IRIS' },
            { y: 132, fill: accent, op: 0.16, label: 'TINT' },
            { y: 162, fill: SLATE, op: 0.35, label: 'MUTED' },
          ].map((sw) => (
            <g key={sw.label}>
              <rect x={256} y={sw.y} width={18} height={18} rx={4} fill={sw.fill} fillOpacity={sw.op} />
              <MonoText x={282} y={sw.y + 13} fill={INK} size={8}>
                {sw.label}
              </MonoText>
            </g>
          ))}
        </svg>
      );
    }
  }
}

export default ProjectArtwork;
