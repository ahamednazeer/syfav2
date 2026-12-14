export type PageHeroArtworkVariant =
  | 'projects'
  | 'courses'
  | 'industrial'
  | 'ipt'
  | 'about'
  | 'contact';

interface PageHeroArtworkProps {
  variant: PageHeroArtworkVariant;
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
  iris: '#6842FF',
} as const;

function HeroGrid() {
  const verticals: number[] = [];
  for (let x = 24; x < 480; x += 24) verticals.push(x);
  const horizontals: number[] = [];
  for (let y = 24; y < 300; y += 24) horizontals.push(y);

  return (
    <g stroke={INK} strokeOpacity="0.055" strokeWidth="1">
      {verticals.map((x) => (
        <line key={`hv-${x}`} x1={x} y1={0} x2={x} y2={300} />
      ))}
      {horizontals.map((y) => (
        <line key={`hh-${y}`} x1={0} y1={y} x2={480} y2={y} />
      ))}
    </g>
  );
}

function HeroCard({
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

function HeroLabel({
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

export function PageHeroArtwork({ variant }: PageHeroArtworkProps) {
  switch (variant) {
    /* 1. Projects — Layered System Blueprint + Viva Verification */
    case 'projects': {
      const accent = HUE.cobalt;
      return (
        <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
          <rect width="480" height="300" rx="20" fill={CANVAS} />
          <HeroGrid />

          {/* Stacked Blueprint Architecture Planes */}
          <HeroCard x={28} y={62} w={252} h={194} rx={12} fill={CANVAS} />
          <HeroCard x={42} y={46} w={252} h={194} rx={12} fill={WHITE} />

          <HeroLabel x={60} y={70} fill={INK} size={10}>
            SYSTEM ARCHITECTURE
          </HeroLabel>
          <rect x={212} y={56} width={66} height={18} rx={4} fill={accent} fillOpacity="0.12" />
          <HeroLabel x={245} y={69} fill={accent} size={9} anchor="middle">
            BLUEPRINT
          </HeroLabel>

          {/* Clean 3-node architecture schematic inside blueprint */}
          <path d="M126 118H166V176H196" stroke={accent} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M126 176H196" stroke={INK} strokeOpacity="0.3" strokeWidth="1.5" />

          <rect x={60} y={98} width={66} height={40} rx={8} fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1.25" />
          <HeroLabel x={93} y={122} fill={accent} size={9} anchor="middle">
            CLIENT
          </HeroLabel>

          <rect x={60} y={156} width={66} height={40} rx={8} fill={CANVAS} stroke={INK} strokeOpacity="0.16" />
          <HeroLabel x={93} y={180} fill={INK} size={9} anchor="middle">
            API
          </HeroLabel>

          <rect x={196} y={156} width={78} height={40} rx={8} fill={WHITE} stroke={INK} strokeOpacity="0.22" />
          <HeroLabel x={235} y={180} fill={INK} size={9} anchor="middle">
            STORAGE
          </HeroLabel>

          <circle cx={166} cy={147} r={5} fill={WHITE} stroke={accent} strokeWidth="1.75" />

          {/* Connector to Viva Readiness Card */}
          <line x1={294} y1={118} x2={322} y2={118} stroke={accent} strokeWidth="1.75" />

          {/* Right-Top: Viva Readiness Seal */}
          <HeroCard x={322} y={52} w={130} h={116} rx={12} stroke={accent} strokeOpacity={0.4} />
          <circle cx={387} cy={98} r={22} fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.5" />
          <path d="M377 98L384 105L397 91" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <HeroLabel x={387} y={146} fill={INK} size={10} anchor="middle">
            VIVA READY
          </HeroLabel>

          {/* Right-Bottom: Spec Deliverable Strip */}
          <HeroCard x={322} y={184} w={130} h={64} rx={12} />
          <HeroLabel x={338} y={208} fill={SLATE} size={9}>
            DELIVERABLES
          </HeroLabel>
          <HeroLabel x={338} y={228} fill={INK} size={10}>
            REPO · DOCS
          </HeroLabel>
        </svg>
      );
    }

    /* 2. Courses — 4-Sprint Stepped Progression & Capstone Deploy */
    case 'courses': {
      const accent = HUE.mint;
      const sprints = [
        { x: 32, y: 178, h: 78, code: 'S1', title: 'CORE' },
        { x: 130, y: 146, h: 110, code: 'S2', title: 'API' },
        { x: 228, y: 114, h: 142, code: 'S3', title: 'BUILD' },
        { x: 326, y: 78, h: 178, code: 'S4', title: 'SHIP', active: true },
      ];
      return (
        <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
          <rect width="480" height="300" rx="20" fill={CANVAS} />
          <HeroGrid />

          <HeroLabel x={32} y={44} fill={SLATE} size={10}>
            CURRICULUM TRAJECTORY
          </HeroLabel>
          <rect x={358} y={30} width={90} height={20} rx={5} fill={accent} fillOpacity="0.12" />
          <HeroLabel x={403} y={44} fill={accent} size={9} anchor="middle">
            4 SPRINTS
          </HeroLabel>

          {/* Progression trend curve */}
          <path
            d="M74 166 C128 148, 174 128, 270 100 C316 86, 352 72, 386 64"
            stroke={accent}
            strokeWidth="1.75"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />

          {/* 4 Stepped Sprint Cards */}
          {sprints.map((sp) => (
            <g key={sp.code}>
              <HeroCard
                x={sp.x}
                y={sp.y}
                w={84}
                h={sp.h}
                rx={10}
                stroke={sp.active ? accent : INK}
                strokeOpacity={sp.active ? 0.5 : 0.12}
              />
              <HeroLabel x={sp.x + 14} y={sp.y + 24} fill={sp.active ? accent : SLATE} size={10}>
                {sp.code}
              </HeroLabel>
              <HeroLabel x={sp.x + 14} y={sp.y + 44} fill={INK} size={10}>
                {sp.title}
              </HeroLabel>
              <rect
                x={sp.x + 14}
                y={sp.y + sp.h - 24}
                width={56}
                height={8}
                rx={4}
                fill={sp.active ? accent : INK}
                fillOpacity={sp.active ? 0.85 : 0.14}
              />
            </g>
          ))}

          {/* Live deployed dot on S4 */}
          <circle cx={394} cy={96} r={5} fill={accent} />
        </svg>
      );
    }

    /* 3. Industrial Training — 6-Week Engineering Workflow Rail */
    case 'industrial': {
      const accent = HUE.cobalt;
      const stages = [
        { x: 28, label: 'GIT PR', sub: 'REVIEW' },
        { x: 138, label: 'CI TEST', sub: 'PASS' },
        { x: 248, label: 'DOCKER', sub: 'IMAGE' },
        { x: 358, label: 'DEPLOY', sub: 'PROD', active: true },
      ];
      return (
        <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
          <rect width="480" height="300" rx="20" fill={CANVAS} />
          <HeroGrid />

          <HeroLabel x={28} y={46} fill={INK} size={10}>
            PRODUCTION WORKFLOW · 6 WEEKS
          </HeroLabel>

          {/* Horizontal rail connecting 4 stages */}
          <line x1={122} y1={128} x2={138} y2={128} stroke={INK} strokeOpacity="0.35" strokeWidth="1.75" />
          <line x1={232} y1={128} x2={248} y2={128} stroke={INK} strokeOpacity="0.35" strokeWidth="1.75" />
          <line x1={342} y1={128} x2={358} y2={128} stroke={accent} strokeWidth="1.75" />

          {stages.map((st) => (
            <g key={st.label}>
              <HeroCard
                x={st.x}
                y={78}
                w={94}
                h={100}
                rx={12}
                stroke={st.active ? accent : INK}
                strokeOpacity={st.active ? 0.5 : 0.12}
              />
              <circle cx={st.x + 18} cy={100} r={3.5} fill={st.active ? accent : SLATE} />
              <HeroLabel x={st.x + 14} y={132} fill={INK} size={10}>
                {st.label}
              </HeroLabel>
              <HeroLabel x={st.x + 14} y={154} fill={st.active ? accent : SLATE} size={9}>
                {st.sub}
              </HeroLabel>
            </g>
          ))}

          {/* Bottom 6-Week Milestone Timeline Card */}
          <HeroCard x={28} y={206} w={424} h={62} rx={12} />
          <line x1={58} y1={238} x2={422} y2={238} stroke={INK} strokeOpacity="0.16" strokeWidth="1.5" />
          <line x1={58} y1={238} x2={350} y2={238} stroke={accent} strokeWidth="2" />
          {[58, 131, 204, 277, 350, 422].map((cx, i) => (
            <g key={cx}>
              <circle
                cx={cx}
                cy={238}
                r={5}
                fill={i < 5 ? accent : WHITE}
                stroke={accent}
                strokeWidth="1.75"
              />
              <HeroLabel x={cx} y={258} fill={SLATE} size={8} anchor="middle">
                {`W${i + 1}`}
              </HeroLabel>
            </g>
          ))}
        </svg>
      );
    }

    /* 4. IPT — 5-Day Sprint Schedule + Active Lab Prototype */
    case 'ipt': {
      const accent = HUE.amber;
      const days = ['D1', 'D2', 'D3', 'D4', 'D5'];
      return (
        <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
          <rect width="480" height="300" rx="20" fill={CANVAS} />
          <HeroGrid />

          <HeroLabel x={30} y={44} fill={INK} size={10}>
            IN-PLANT TRAINING · 5-DAY LAB SPRINT
          </HeroLabel>

          {/* 5 Day Tiles */}
          {days.map((d, i) => {
            const x = 30 + i * 86;
            const active = i === 4;
            return (
              <g key={d}>
                <HeroCard
                  x={x}
                  y={64}
                  w={74}
                  h={86}
                  rx={10}
                  stroke={active ? accent : INK}
                  strokeOpacity={active ? 0.55 : 0.12}
                />
                <HeroLabel x={x + 37} y={92} fill={active ? accent : INK} size={11} anchor="middle">
                  {d}
                </HeroLabel>
                <rect
                  x={x + 14}
                  y={108}
                  width={46}
                  height={6}
                  rx={3}
                  fill={active ? accent : INK}
                  fillOpacity={active ? 0.8 : 0.15}
                />
                <rect
                  x={x + 14}
                  y={122}
                  width={32}
                  height={6}
                  rx={3}
                  fill={INK}
                  fillOpacity="0.1"
                />
              </g>
            );
          })}

          {/* Vertical connector to Lab Module */}
          <line x1={240} y1={150} x2={240} y2={182} stroke={accent} strokeWidth="1.75" strokeDasharray="4 3" />

          {/* Bottom Lab Prototype Module */}
          <HeroCard x={30} y={182} w={420} h={84} rx={12} />
          <rect x={48} y={200} width={98} height={48} rx={8} fill={accent} fillOpacity="0.12" stroke={accent} strokeOpacity="0.4" />
          <HeroLabel x={97} y={228} fill={accent} size={10} anchor="middle">
            LAB MODULE
          </HeroLabel>

          <line x1={146} y1={224} x2={198} y2={224} stroke={INK} strokeOpacity="0.3" strokeWidth="1.5" />
          <circle cx={206} cy={224} r={4} fill={accent} />
          <line x1={214} y1={224} x2={264} y2={224} stroke={INK} strokeOpacity="0.3" strokeWidth="1.5" />

          <rect x={264} y={200} width={168} height={48} rx={8} fill={CANVAS} stroke={INK} strokeOpacity="0.12" />
          <HeroLabel x={280} y={220} fill={INK} size={10}>
            LIVE DEMO + REPORT
          </HeroLabel>
          <HeroLabel x={280} y={236} fill={SLATE} size={9}>
            CERTIFIED ATTENDANCE
          </HeroLabel>
        </svg>
      );
    }

    /* 5. About — Student + Mentor Co-Engineering Bridge */
    case 'about': {
      const accent = HUE.iris;
      return (
        <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
          <rect width="480" height="300" rx="20" fill={CANVAS} />
          <HeroGrid />

          {/* Left: Student Builder Card */}
          <HeroCard x={28} y={62} w={132} h={176} rx={12} />
          <HeroLabel x={46} y={90} fill={INK} size={10}>
            STUDENT
          </HeroLabel>
          <HeroLabel x={46} y={108} fill={SLATE} size={9}>
            BUILDER
          </HeroLabel>
          <rect x={46} y={132} width={96} height={8} rx={3} fill={accent} fillOpacity="0.7" />
          <rect x={46} y={148} width={76} height={7} rx={3} fill={INK} fillOpacity="0.16" />
          <rect x={46} y={164} width={88} height={7} rx={3} fill={INK} fillOpacity="0.12" />
          <rect x={46} y={196} width={96} height={24} rx={6} fill={CANVAS} stroke={INK} strokeOpacity="0.1" />
          <HeroLabel x={94} y={212} fill={INK} size={9} anchor="middle">
            OWNERSHIP
          </HeroLabel>

          {/* Right: Mentor Architect Card */}
          <HeroCard x={320} y={62} w={132} h={176} rx={12} />
          <HeroLabel x={338} y={90} fill={INK} size={10}>
            MENTOR
          </HeroLabel>
          <HeroLabel x={338} y={108} fill={SLATE} size={9}>
            ARCHITECT
          </HeroLabel>
          <rect x={338} y={132} width={96} height={8} rx={3} fill={INK} fillOpacity="0.72" />
          <rect x={338} y={148} width={82} height={7} rx={3} fill={INK} fillOpacity="0.16" />
          <rect x={338} y={164} width={68} height={7} rx={3} fill={INK} fillOpacity="0.12" />
          <rect x={338} y={196} width={96} height={24} rx={6} fill={accent} fillOpacity="0.12" />
          <HeroLabel x={386} y={212} fill={accent} size={9} anchor="middle">
            CODE REVIEW
          </HeroLabel>

          {/* Precision bridge connectors */}
          <line x1={160} y1={150} x2={192} y2={150} stroke={accent} strokeWidth="1.75" />
          <line x1={288} y1={150} x2={320} y2={150} stroke={accent} strokeWidth="1.75" />

          {/* Center: Shared Live System Core */}
          <HeroCard x={192} y={96} w={96} h={108} rx={12} stroke={accent} strokeOpacity={0.5} />
          <circle cx={240} cy={138} r={18} fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.5" />
          <circle cx={240} cy={138} r={5} fill={accent} />
          <HeroLabel x={240} y={178} fill={INK} size={9} anchor="middle">
            LIVE SYSTEM
          </HeroLabel>
        </svg>
      );
    }

    /* 6. Contact — Technical Brief Signal to Mentor Desk */
    case 'contact':
    default: {
      const accent = HUE.mint;
      return (
        <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
          <rect width="480" height="300" rx="20" fill={CANVAS} />
          <HeroGrid />

          {/* Left: Structured Inquiry Brief Card */}
          <HeroCard x={30} y={56} w={204} h={188} rx={12} />
          <HeroLabel x={48} y={82} fill={INK} size={10}>
            TECHNICAL BRIEF
          </HeroLabel>
          <line x1={48} y1={96} x2={216} y2={96} stroke={INK} strokeOpacity="0.1" />
          {/* Envelope fold geometry */}
          <path d="M48 112L132 162L216 112" stroke={INK} strokeOpacity="0.22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={132} cy={160} r={12} fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.5" />
          <circle cx={132} cy={160} r={3.5} fill={accent} />
          <rect x={48} y={196} width={168} height={26} rx={6} fill={CANVAS} stroke={INK} strokeOpacity="0.1" />
          <HeroLabel x={132} y={213} fill={SLATE} size={9} anchor="middle">
            TOPIC · STACK · TIMELINE
          </HeroLabel>

          {/* Signal transmission wave arcs */}
          <path d="M250 138C258 145 258 159 250 166" stroke={accent} strokeWidth="1.75" strokeLinecap="round" />
          <path d="M262 126C276 139 276 165 262 178" stroke={accent} strokeOpacity="0.55" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M274 114C294 133 294 171 274 190" stroke={accent} strokeOpacity="0.25" strokeWidth="1.75" strokeLinecap="round" />

          {/* Right: Mentor Desk Response Queue */}
          <HeroCard x={304} y={56} w={146} h={84} rx={12} stroke={accent} strokeOpacity={0.45} />
          <circle cx={322} cy={80} r={4} fill={accent} />
          <HeroLabel x={334} y={84} fill={INK} size={10}>
            MENTOR DESK
          </HeroLabel>
          <HeroLabel x={320} y={114} fill={accent} size={10}>
            DIRECT REPLY
          </HeroLabel>

          <HeroCard x={304} y={158} w={146} h={86} rx={12} />
          <HeroLabel x={320} y={184} fill={SLATE} size={9}>
            NEXT STEP
          </HeroLabel>
          <HeroLabel x={320} y={208} fill={INK} size={10}>
            15-MIN SCOPE
          </HeroLabel>
          <HeroLabel x={320} y={226} fill={SLATE} size={9}>
            NO OBLIGATION
          </HeroLabel>
        </svg>
      );
    }
  }
}

export default PageHeroArtwork;
