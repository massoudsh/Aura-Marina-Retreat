import { farmPhaseOneCallouts, farmPhaseOneCopy, farmPhaseOneDrawingCopy } from '@/src/pages/farm.content';
import type { Locale } from '@/types';

const C = {
  soul: '#1C1810',
  gold: '#C8A96E',
  paper: '#FAF7F0',
  orchard: '#55654A',
  garden: '#77854F',
  water: '#4F7471',
  hub: '#B3A078',
  workshop: '#8D7757',
  phase2Fill: '#F0E3C8',
  phase2Ink: '#8A6A4F',
  phase3Fill: '#F4EEE2',
  hatch: '#B3A184',
  track: '#D9CCB4',
  trackEdge: '#7A6A50',
  pipe: '#D8ECF0',
  pond: '#8FB7BA',
  hedge: '#3F5136',
  wall: '#6F5D45',
};

// 10 px = 1 m. Site boundary is 25 × 200 m (250 × 2,000 px), folded into two
// 100 m rows at 10 px/m: row 1 is chainage 0–100 m (y 70–320) and row 2 is
// chainage 100–200 m (y 390–640). Both rows start at x = 60.
const ROW1_Y = 70;
const ROW2_Y = 390;
const ROW_H = 250;

// Orchard: 60 trees in 10 columns (5 m apart) × 6 rows (3.6 m apart).
const TREE_COLS = [105, 155, 205, 255, 305, 355, 405, 455, 505, 555];
const TREE_ROWS = [112, 148, 184, 220, 256, 292];
const POLLINATOR = [130, 202, 274];

// Kitchen garden quarters: bed rows start at x + 34 and run across x.
const QUARTERS = [
  { x: 574, y: 106 },
  { x: 718, y: 106 },
  { x: 574, y: 216 },
  { x: 718, y: 216 },
];

const BADGES: Record<number, [number, number]> = {
  1: [902, 122],
  2: [960, 100],
  3: [966, 288],
  4: [330, 186],
  5: [589, 290],
  6: [480, 130],
  7: [1038, 104],
  8: [1042, 157],
  9: [128, 552],
  10: [1022, 226],
  11: [300, 312],
  12: [1044, 270],
  13: [244, 588],
  14: [360, 536],
  15: [688, 630],
};
const SCALE = [0, 5, 10, 15, 20];

const halo = { paintOrder: 'stroke' as const, stroke: C.paper, strokeWidth: 3.5, strokeLinejoin: 'round' as const };
const haloDark = { paintOrder: 'stroke' as const, stroke: C.soul, strokeWidth: 3, strokeLinejoin: 'round' as const };

export default function FarmPhaseOnePlan({ locale }: { locale: Locale }) {
  const d = farmPhaseOneDrawingCopy;
  const copy = farmPhaseOneCopy;
  const number = new Intl.NumberFormat(locale);
  const scaleLabel = (value: number) => (value === 20 ? `${number.format(20)} ${d.scaleUnit[locale]}` : number.format(value));

  return (
    <svg
      viewBox="0 0 1120 730"
      role="img"
      aria-labelledby="farm-phase-one-plan-title farm-phase-one-plan-desc"
      data-testid="farm-phase-one-plan"
      className="h-auto w-full"
      style={{ direction: 'ltr' }}
    >
      <title id="farm-phase-one-plan-title">{copy.drawingTitle[locale]}</title>
      <desc id="farm-phase-one-plan-desc">{copy.drawingAlt[locale]}</desc>
      <defs>
        <pattern id="farm-phase-one-hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="12" stroke={C.hatch} strokeWidth="2" />
        </pattern>
        <pattern id="farm-phase-one-paving" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="16" stroke="#B79C72" strokeWidth="1" opacity="0.5" />
        </pattern>
        <pattern id="farm-phase-one-shade" width="8" height="8" patternUnits="userSpaceOnUse">
          <line x1="0" y1="8" x2="8" y2="0" stroke="#3F5B47" strokeWidth="0.8" opacity="0.5" />
        </pattern>
      </defs>

      {/* Site plates — row 1 (0–100 m) and row 2 (100–200 m) */}
      <rect x="60" y={ROW1_Y} width="1000" height={ROW_H} fill={C.paper} />
      <rect x="60" y={ROW2_Y} width="1000" height={ROW_H} fill={C.paper} />

      {/* Phase 2 — poultry orchard and arrival court, dashed */}
      <g data-zone="hens">
        <rect x="280" y="390" width="120" height="250" fill={C.phase2Fill} stroke={C.phase2Ink} strokeWidth="1.6" strokeDasharray="7 5" />
      </g>
      <g data-zone="arrival">
        <rect x="160" y="390" width="120" height="250" fill={C.phase2Fill} stroke={C.phase2Ink} strokeWidth="1.6" strokeDasharray="7 5" />
      </g>

      {/* Phase 3 block — hatched, only if approved */}
      <g data-zone="phase-3">
        <rect x="400" y="390" width="660" height="250" fill={C.phase3Fill} />
        <rect x="400" y="390" width="660" height="250" fill="url(#farm-phase-one-hatch)" opacity="0.45" />
        <rect x="400" y="390" width="660" height="250" fill="none" stroke={C.phase2Ink} strokeWidth="1.6" strokeDasharray="9 5" />
        <rect x="700" y="390" width="200" height="250" fill={C.gold} opacity="0.18" />
        <rect x="900" y="390" width="80" height="250" fill="#3D6F80" opacity="0.16" />
        <rect x="980" y="390" width="80" height="250" fill="#925742" opacity="0.14" />
        {[700, 900, 980].map((x) => (
          <line key={`p3-${x}`} x1={x} y1="390" x2={x} y2="640" stroke={C.phase2Ink} strokeWidth="1" strokeDasharray="4 5" opacity="0.45" />
        ))}
      </g>

      {/* Phase 1 — built now, row 1 */}
      <g data-zone="orchard">
        <rect x="90" y="70" width="480" height="250" fill={C.orchard} />
      </g>
      <g data-zone="garden">
        <rect x="570" y="70" width="280" height="250" fill={C.garden} />
      </g>
      <g data-zone="water">
        <rect x="850" y="70" width="140" height="250" fill={C.water} />
      </g>
      <g data-zone="hub">
        <rect x="990" y="70" width="70" height="250" fill={C.hub} />
      </g>
      {/* Phase 1 — built now, row 2 */}
      <g data-zone="workshop">
        <rect x="60" y="390" width="100" height="250" fill={C.workshop} />
      </g>
      <rect x="60" y="70" width="30" height="250" fill="#E4D9BF" />
      <rect x="60" y="70" width="30" height="250" fill="url(#farm-phase-one-paving)" opacity="0.6" />

      {/* 10 m grid */}
      <g stroke={C.soul} strokeWidth="1" opacity="0.09" aria-hidden="true">
        {[160, 260, 360, 460, 560, 660, 760, 860, 960].map((x) => (
          <line key={`gx1-${x}`} x1={x} y1="70" x2={x} y2="320" />
        ))}
        {[160, 260, 360, 460, 560, 660, 760, 860, 960].map((x) => (
          <line key={`gx2-${x}`} x1={x} y1="390" x2={x} y2="640" />
        ))}
        {[170, 270].map((y) => (
          <line key={`gy1-${y}`} x1="60" y1={y} x2="1060" y2={y} />
        ))}
        {[490, 590].map((y) => (
          <line key={`gy2-${y}`} x1="60" y1={y} x2="1060" y2={y} />
        ))}
      </g>

      {/* Service track — 1.2 m gravel, from the temporary service gate through both rows */}
      <g data-layer="track" fill="none" strokeLinejoin="round">
        <path d="M 60 312 H 1060" stroke={C.trackEdge} strokeWidth="11" opacity="0.55" />
        <path d="M 60 312 H 1060" stroke={C.track} strokeWidth="7.5" />
        <path d="M 330 312 V 294" stroke={C.trackEdge} strokeWidth="8" opacity="0.45" />
        <path d="M 330 312 V 294" stroke={C.track} strokeWidth="5" />
        <path d="M 710 312 V 214" stroke={C.trackEdge} strokeWidth="8" opacity="0.45" />
        <path d="M 710 312 V 214" stroke={C.track} strokeWidth="5" />
        <path d="M 880 312 V 302" stroke={C.trackEdge} strokeWidth="8" opacity="0.45" />
        <path d="M 880 312 V 302" stroke={C.track} strokeWidth="5" />
        <path d="M 1012 312 V 290" stroke={C.trackEdge} strokeWidth="8" opacity="0.45" />
        <path d="M 1012 312 V 290" stroke={C.track} strokeWidth="5" />
        <path d="M 60 398 H 400" stroke={C.trackEdge} strokeWidth="11" opacity="0.55" />
        <path d="M 60 398 H 400" stroke={C.track} strokeWidth="7.5" />
        <path d="M 110 398 V 414" stroke={C.trackEdge} strokeWidth="8" opacity="0.45" />
        <path d="M 110 398 V 414" stroke={C.track} strokeWidth="5" />
        <text x="180" y="390" fontSize="8" fill={C.soul}>{d.track[locale]}</text>
        <text x="430" y="302" fontSize="9" fill="#FBF7EC" style={haloDark}>
          {d.track[locale]}
        </text>
        {/* Temporary service gate on the west edge of row 1 */}
        <g data-structure="service-gate">
          <rect x="64" y="304" width="4" height="16" fill={C.soul} />
          <rect x="84" y="304" width="4" height="16" fill={C.soul} />
          <rect x="68" y="308" width="6" height="12" fill={C.paper} stroke={C.soul} strokeWidth="1" />
          <rect x="78" y="308" width="6" height="12" fill={C.paper} stroke={C.soul} strokeWidth="1" />
        </g>
        <text x="60" y="336" fontSize="9" fill={C.soul}>
          {d.gate[locale]}
        </text>
      </g>

      {/* Row 1 · Orchard — 60 trees in 6 rows of 10, pollinator strips, drip lines */}
      <g data-detail="orchard">
        <text x="100" y="86" fontSize="12.5" fontWeight="600" fill="#FBF7EC" style={haloDark}>{d.orchard[locale]}</text>
        <text x="100" y="99" fontSize="8.5" fill="#FBF7EC" style={haloDark}>{d.orchardSub[locale]}</text>
        {POLLINATOR.map((y) => (
          <g key={`pollinator-${y}`}>
            <rect x="98" y={y - 2.5} width="464" height="5" rx="2.5" fill="#D7DD9C" stroke="#9AA56A" strokeWidth="0.6" />
            {Array.from({ length: 23 }, (_, index) => (
              <circle key={index} cx={106 + index * 20} cy={y} r="1.5" fill="#F2E8A8" />
            ))}
          </g>
        ))}
        {TREE_ROWS.map((y) =>
          TREE_COLS.map((x) => (
            <g key={`tree-${x}-${y}`} data-tree="">
              <circle cx={x} cy={y} r="8.5" fill="#243520" />
              <circle cx={x - 2} cy={y - 2.5} r="4.2" fill="#7D9A66" opacity="0.9" />
            </g>
          )),
        )}
      </g>

      {/* Irrigation mains and dripper lines */}
      <g data-detail="irrigation" fill="none" stroke={C.pipe} strokeWidth="1.4" strokeDasharray="4 3" opacity="0.95">
        <path d="M 856 284 V 262 H 890" />
        <path d="M 890 262 V 100" />
        <path d="M 890 262 V 300" />
        {TREE_ROWS.map((y) => (
          <path key={`row-${y}`} d={`M 520 ${y} H 98`} strokeDasharray="3 4" strokeWidth="1.2" />
        ))}
        {QUARTERS.map((quarter, index) => (
          <path key={`quarter-${index}`} d={`M 710 209 H ${quarter.x + 64}`} strokeDasharray="3 4" strokeWidth="1.2" />
        ))}
      </g>

      {/* Row 1 · Four-quarter kitchen garden — 16 raised beds around a cross channel */}
      <g data-detail="garden">
        <text x="578" y="86" fontSize="12" fontWeight="600" fill="#FBF7EC" style={haloDark}>{d.garden[locale]}</text>
        <text x="578" y="99" fontSize="8.5" fill="#FBF7EC" style={haloDark}>{d.gardenSub[locale]}</text>
        {QUARTERS.map((quarter, qIndex) =>
          Array.from({ length: 4 }, (_, bedIndex) => (
            <g key={`bed-${qIndex}-${bedIndex}`} data-bed="">
              <rect x={quarter.x + 34} y={quarter.y + 6 + bedIndex * 24} width="60" height="12" rx="1" fill="#D8C7A4" stroke={C.wall} strokeWidth="0.8" />
              <rect
                x={quarter.x + 37}
                y={quarter.y + 8.5 + bedIndex * 24}
                width="54"
                height="7"
                rx="0.8"
                fill={(qIndex + bedIndex) % 2 === 0 ? '#7D975C' : '#8AA466'}
              />
            </g>
          )),
        )}
        <rect x="570" y="204" width="280" height="10" fill="#4F7F8C" />
        <rect x="705" y="70" width="10" height="250" fill="#4F7F8C" />
        <circle cx="710" cy="209" r="9" fill="#4F7F8C" stroke="#D8ECF0" strokeWidth="1" />
      </g>

      {/* Row 1 · Water court — Phase 1 tanks, pump, manifold; Phase 3 pond & pergola */}
      <g data-detail="water">
        <text x="857" y="84" fontSize="11.5" fontWeight="600" fill="#FBF7EC" style={haloDark}>{d.waterCourt[locale]}</text>
        <text x="857" y="96" fontSize="8.5" fill="#FBF7EC" style={haloDark}>
          {locale === 'fa' ? '۳۵۰ م²' : '350 m²'}
        </text>

        <g data-structure="tanks">
          <rect x="862" y="108" width="36" height="76" rx="4" fill="#2F4B49" opacity="0.55" />
          {[128, 166].map((cy) => (
            <g key={`tank-${cy}`}>
              <circle cx="880" cy={cy} r="14" fill="#3B5D5A" stroke="#F7F3EA" strokeWidth="1.5" />
              <circle cx="880" cy={cy} r="9" fill="none" stroke="#F7F3EA" strokeWidth="0.8" opacity="0.7" />
              <path d={`M 872 ${cy} H 888 M 880 ${cy - 8} V ${cy + 8}`} stroke="#F7F3EA" strokeWidth="0.6" opacity="0.6" />
            </g>
          ))}
        </g>

        <g data-structure="pump-pad">
          <rect x="906" y="108" width="68" height="38" rx="3" fill="#2F4B49" opacity="0.55" />
          <circle cx="924" cy="127" r="8" fill={C.gold} stroke={C.soul} strokeWidth="1" />
          <rect x="940" y="117" width="18" height="18" rx="1.5" fill="#D8ECF0" stroke="#2E4F59" strokeWidth="1" />
          <path d="M 932 127 H 940 M 958 127 H 966" stroke="#D8ECF0" strokeWidth="1.2" />
        </g>

        <g data-structure="pond">
          <ellipse cx="930" cy="190" rx="30" ry="15" fill={C.pond} fillOpacity="0.38" stroke="#F7F3EA" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="930" y="193" textAnchor="middle" fontSize="7.5" fill="#FBF7EC" style={haloDark}>
            {locale === 'fa' ? 'فاز ۳' : locale === 'es' ? 'Fase 3' : 'Phase 3'}
          </text>
        </g>

        {/* Phase 3 shade pergola, dashed */}
        <g data-structure="pergola">
          <rect x="902" y="216" width="72" height="46" fill="none" stroke="#F7F3EA" strokeWidth="1.2" strokeDasharray="4 3" />
          {[911, 920, 929, 938, 947, 956, 965].map((x) => (
            <line key={x} x1={x} y1="216" x2={x} y2="262" stroke="#F7F3EA" strokeWidth="1" strokeDasharray="3 3" opacity="0.75" />
          ))}
          <text x="938" y="255" textAnchor="middle" fontSize="7.5" fill="#FBF7EC" style={haloDark}>
            {locale === 'fa' ? 'فاز ۳' : locale === 'es' ? 'Fase 3' : 'Phase 3'}
          </text>
        </g>

        <g data-structure="manifold">
          <rect x="858" y="282" width="68" height="20" rx="2" fill="#2F4B49" />
          {[864, 875, 886, 897, 908].map((x) => (
            <rect key={x} x={x} y="285" width="7" height="12" fill={C.gold} stroke={C.soul} strokeWidth="0.6" />
          ))}
          {[934, 948].map((x) => (
            <rect key={x} x={x} y="286" width="8" height="8" rx="1" fill={C.paper} stroke={C.soul} strokeWidth="0.7" />
          ))}
        </g>
      </g>

      {/* Row 1 · Staff hub — shade nursery, three-bay compost, handwash, weather station */}
      <g data-detail="hub">
        <g data-structure="nursery">
          <rect x="996" y="108" width="30" height="40" rx="2" fill="#D6E2D2" stroke="#3F5B47" strokeWidth="1.1" />
          <rect x="996" y="108" width="30" height="40" rx="2" fill="url(#farm-phase-one-shade)" />
          <path d="M 996 118 H 1026 M 996 128 H 1026 M 996 138 H 1026" stroke="#3F5B47" strokeWidth="0.6" opacity="0.6" />
          <text x="996" y="159" fontSize="7" fill={C.soul}>{d.nursery[locale]}</text>
        </g>
        <g data-structure="compost">
          {[996, 1016, 1036].map((x) => (
            <g key={x}>
              <rect x={x} y="170" width="16" height="22" fill="#7E6A4E" stroke={C.soul} strokeWidth="0.9" />
              <path d={`M ${x} 177 H ${x + 16} M ${x} 184 H ${x + 16}`} stroke={C.soul} strokeWidth="0.6" opacity="0.45" />
            </g>
          ))}
          <text x="996" y="204" fontSize="7" fill={C.soul}>{d.compost[locale]}</text>
        </g>
        <g data-structure="handwash">
          <rect x="998" y="220" width="14" height="14" rx="1.5" fill="#D8ECF0" stroke="#2E4F59" strokeWidth="1.1" />
          <circle cx="1005" cy="226" r="2" fill="#2E4F59" />
          <text x="996" y="246" fontSize="7" fill={C.soul}>{locale === 'fa' ? 'شست‌وشو' : locale === 'es' ? 'Lavamanos' : 'Handwash'}</text>
        </g>
        <g data-structure="weather">
          <line x1="1026" y1="258" x2="1026" y2="286" stroke={C.soul} strokeWidth="1.5" />
          <line x1="1018" y1="265" x2="1034" y2="265" stroke={C.soul} strokeWidth="1.1" />
          <circle cx="1026" cy="254" r="4.5" fill="none" stroke={C.soul} strokeWidth="1.2" />
          <text x="996" y="299" fontSize="7" fill={C.soul}>{d.weather[locale]}</text>
        </g>
        <text x="1054" y="210" textAnchor="middle" fontSize="8" fontWeight="700" letterSpacing="0.06em" fill={C.soul} transform="rotate(-90 1054 210)">
          {d.hub[locale]}
        </text>
      </g>

      {/* Row 2 · Existing workshop — 10 × 10 m building, tool store, service yard */}
      <g data-detail="workshop">
        <g data-structure="workshop">
          <rect x="62" y="414" width="96" height="94" fill="#A89170" stroke={C.soul} strokeWidth="1.8" />
          <rect x="68" y="420" width="84" height="82" fill="#C9B590" stroke={C.wall} strokeWidth="0.9" />
          {/* Roof ridge and wall openings */}
          <path d="M 62 414 L 158 508 M 158 414 L 62 508" stroke={C.soul} strokeWidth="0.7" opacity="0.2" />
          <rect x="98" y="500" width="18" height="6" fill={C.paper} stroke={C.soul} strokeWidth="1" />
          <path d="M 98 506 A 18 18 0 0 0 116 506" fill="none" stroke={C.soul} strokeWidth="0.8" opacity="0.7" />
          <rect x="76" y="420" width="14" height="4" fill={C.paper} stroke={C.soul} strokeWidth="0.8" />
          <rect x="128" y="420" width="14" height="4" fill={C.paper} stroke={C.soul} strokeWidth="0.8" />
          {/* Tool store shelving bays + chemical cabinet */}
          <rect x="132" y="432" width="16" height="34" fill="#D6C7A8" stroke={C.wall} strokeWidth="0.8" />
          <path d="M 132 443 H 148 M 132 454 H 148" stroke={C.wall} strokeWidth="0.7" />
          <rect x="132" y="472" width="10" height="10" fill="#E0B0A0" stroke="#8A4A3C" strokeWidth="0.7" />
          <text x="112" y="452" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FBF7EC" style={haloDark}>{d.workshop[locale]}</text>
          <text x="112" y="465" textAnchor="middle" fontSize="8" fill="#FBF7EC" style={haloDark}>{d.workshopNote[locale]}</text>
          <text x="112" y="478" textAnchor="middle" fontSize="7" fill="#FBF7EC" style={haloDark}>
            {locale === 'fa' ? '۱۰ × ۱۰ متر' : '10 × 10 m'}
          </text>
        </g>
        <g data-structure="service-yard">
          <rect x="64" y="520" width="92" height="116" fill="url(#farm-phase-one-paving)" opacity="0.55" />
          <rect x="72" y="532" width="16" height="12" rx="1" fill="#D8C7A4" stroke={C.wall} strokeWidth="0.8" />
          <rect x="92" y="532" width="16" height="12" rx="1" fill="#D8C7A4" stroke={C.wall} strokeWidth="0.8" />
          <text x="64" y="600" fontSize="8" fill={C.soul} style={halo}>{d.yard[locale]}</text>
        </g>
      </g>

      {/* Row 2 · Arrival court (Phase 2) — guest gate, forecourt, welcome board */}
      <g data-detail="arrival">
        <text x="164" y="416" fontSize="10.5" fontWeight="600" fill={C.soul}>{d.arrival[locale]}</text>
        <text x="164" y="430" fontSize="8" fontWeight="700" letterSpacing="0.14em" fill={C.phase2Ink}>{d.arrivalSub[locale]}</text>
        <g data-structure="welcome-board">
          <rect x="181" y="464" width="22" height="10" fill="#7A5A3C" stroke={C.soul} strokeWidth="0.8" />
          <line x1="192" y1="474" x2="192" y2="488" stroke={C.soul} strokeWidth="1.3" />
          <text x="181" y="458" fontSize="7" fill={C.soul} style={halo}>{d.welcomeBoard[locale]}</text>
        </g>
        <g data-structure="forecourt">
          <rect x="182" y="498" width="76" height="122" fill="#EAD9B8" stroke="#B79C72" strokeWidth="0.9" />
          <rect x="182" y="498" width="76" height="122" fill="url(#farm-phase-one-paving)" />
          <rect x="214" y="500" width="16" height="140" fill="#F7F1E4" opacity="0.9" />
          {[250, 505, 540, 575, 610].slice(1).map((y) => (
            <circle key={y} cx="250" cy={y} r="5" fill="#8E9B6A" stroke="#5F6B45" strokeWidth="0.7" />
          ))}
        </g>
        <g data-structure="guest-gate">
          <rect x="202" y="620" width="36" height="8" fill="#8A6A4F" stroke={C.soul} strokeWidth="0.9" />
          <rect x="204" y="628" width="4" height="12" fill={C.soul} />
          <rect x="232" y="628" width="4" height="12" fill={C.soul} />
          <path d="M 208 630 L 218 636 M 232 630 L 222 636" stroke={C.soul} strokeWidth="1.1" />
          <text x="220" y="662" textAnchor="middle" fontSize="8.5" fill={C.phase2Ink}>{d.guestGate[locale]}</text>
        </g>
      </g>

      {/* Row 2 · Poultry orchard (Phase 2) — fenced run, coop building, trees */}
      <g data-detail="hens">
        <text x="286" y="600" fontSize="10" fontWeight="600" fill={C.soul}>{d.hens[locale]}</text>
        <text x="286" y="613" fontSize="8" fontWeight="700" letterSpacing="0.14em" fill={C.phase2Ink}>{d.hensSub[locale]}</text>
        <rect x="286" y="398" width="108" height="228" fill="none" stroke={C.phase2Ink} strokeWidth="1.1" strokeDasharray="6 4" />
        <rect x="294" y="406" width="92" height="212" fill="none" stroke={C.phase2Ink} strokeWidth="0.9" strokeDasharray="3 4" opacity="0.65" />
        <g data-structure="coop">
          <rect x="302" y="416" width="40" height="30" fill="#B08560" stroke={C.soul} strokeWidth="1.1" />
          <path d="M 302 431 L 322 416 L 342 431" fill="none" stroke={C.soul} strokeWidth="0.9" />
          <rect x="316" y="434" width="10" height="12" fill={C.paper} stroke={C.soul} strokeWidth="0.7" />
          <text x="346" y="426" fontSize="7" fill={C.soul}>{d.coop[locale]}</text>
        </g>
        {[[360, 462], [372, 486], [320, 500], [360, 508], [308, 548], [368, 572], [330, 590]].map(([cx, cy]) => (
          <g key={`hen-tree-${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="7.5" fill="#59694C" />
            <circle cx={cx - 1.5} cy={cy - 2} r="3.6" fill="#8CA474" opacity="0.9" />
          </g>
        ))}
      </g>

      {/* Row 2 · Phase 3 — only if approved: play garden, table pavilion, pool, fire court */}
      <g data-detail="phase3">
        <text x="408" y="407" fontSize="9.5" fontWeight="700" letterSpacing="0.06em" fill={C.soul} style={halo}>{d.p3Title[locale]}</text>

        {/* Play garden · padel court 10 × 20 m, boulder, volleyball lawn, hedge maze + fire circle */}
        <g data-structure="padel">
          <rect x="410" y="418" width="204" height="104" fill="none" stroke={C.soul} strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
          <rect x="412" y="420" width="200" height="100" fill="#7F8F86" opacity="0.35" stroke={C.soul} strokeWidth="1.5" />
          <rect x="422" y="430" width="180" height="80" fill="none" stroke="#FBF7EC" strokeWidth="1.2" />
          <line x1="512" y1="430" x2="512" y2="510" stroke={C.soul} strokeWidth="1.2" />
          <line x1="472" y1="430" x2="472" y2="510" stroke="#FBF7EC" strokeWidth="0.9" />
          <line x1="552" y1="430" x2="552" y2="510" stroke="#FBF7EC" strokeWidth="0.9" />
          <line x1="472" y1="470" x2="552" y2="470" stroke="#FBF7EC" strokeWidth="0.9" />
          <circle cx="512" cy="430" r="2.5" fill={C.soul} />
          <circle cx="512" cy="510" r="2.5" fill={C.soul} />
          <text x="512" y="426" textAnchor="middle" fontSize="8" fontWeight="600" fill={C.soul} style={halo}>{d.padel[locale]}</text>
        </g>
        <g data-structure="boulder">
          <polygon points="636,446 640,432 650,427 660,433 663,446 653,453 641,451" fill="#6B6258" stroke={C.soul} strokeWidth="0.9" />
          <text x="650" y="468" textAnchor="middle" fontSize="7.5" fill={C.soul} style={halo}>{d.boulder[locale]}</text>
        </g>
        <g data-structure="volleyball">
          <rect x="622" y="476" width="70" height="128" fill="#9AA56A" opacity="0.35" stroke="#6F7B45" strokeWidth="1.1" strokeDasharray="5 4" />
          <line x1="622" y1="540" x2="692" y2="540" stroke={C.soul} strokeWidth="1" strokeDasharray="3 3" />
          <text x="657" y="592" textAnchor="middle" fontSize="7.5" fill={C.soul} style={halo}>{d.volleyball[locale]}</text>
        </g>
        <g data-structure="maze">
          <g fill="none" stroke={C.hedge} strokeWidth="3.2" strokeLinecap="square">
            <path d="M 418 538 H 500 M 520 538 H 606" />
            <path d="M 418 622 H 482 M 502 622 H 606" />
            <path d="M 418 538 V 574 M 418 594 V 622" />
            <path d="M 606 538 V 556 M 606 576 V 622" />
            <path d="M 440 558 H 520 M 546 558 H 584" />
            <path d="M 440 602 H 488 M 512 602 H 584" />
            <path d="M 440 558 V 580 M 440 596 V 602" />
            <path d="M 584 558 V 580 M 584 596 V 602" />
          </g>
          <circle cx="512" cy="580" r="42" fill="none" stroke={C.hedge} strokeWidth="3" strokeDasharray="52 10" />
          <circle cx="512" cy="580" r="26" fill="#925742" fillOpacity="0.42" stroke="#6B3F31" strokeWidth="1.4" />
          <circle cx="512" cy="580" r="18" fill="none" stroke="#6B3F31" strokeWidth="0.9" strokeDasharray="4 3" />
          <circle cx="512" cy="580" r="7" fill="#6B3F31" fillOpacity="0.65" />
        </g>

        {/* Table pavilion & open kitchen · 14 × 8 m footprint under pergola, shaded terrace */}
        <g data-structure="pavilion">
          <rect x="724" y="404" width="140" height="80" fill="#D8C7A4" stroke={C.soul} strokeWidth="1.7" />
          <rect x="728" y="408" width="132" height="72" fill="#E8DCC4" stroke={C.wall} strokeWidth="0.8" />
          <rect x="732" y="412" width="124" height="12" fill="#8D7757" stroke={C.soul} strokeWidth="0.6" />
          <circle cx="742" cy="418" r="3" fill={C.paper} stroke={C.soul} strokeWidth="0.6" />
          {[826, 832, 838, 844].map((x) => (
            <circle key={x} cx={x} cy="418" r="1.5" fill={C.soul} />
          ))}
          <rect x="744" y="438" width="100" height="12" fill="#7A5A3C" stroke={C.soul} strokeWidth="0.6" />
          {Array.from({ length: 9 }, (_, i) => (
            <g key={`chair-${i}`}>
              <circle cx={748 + i * 12} cy="434" r="2.4" fill="#B3A078" />
              <circle cx={748 + i * 12} cy="454" r="2.4" fill="#B3A078" />
            </g>
          ))}
          <rect x="834" y="458" width="26" height="20" fill="#D6E2D2" stroke="#3F5B47" strokeWidth="0.8" />
          <path d="M 847 458 V 478 M 840 466 H 854" stroke="#3F5B47" strokeWidth="0.6" />
          <rect x="724" y="484" width="140" height="62" fill="none" stroke={C.wall} strokeWidth="1" />
          {Array.from({ length: 11 }, (_, i) => (
            <line key={`slat-${i}`} x1={734 + i * 12} y1="484" x2={734 + i * 12} y2="546" stroke={C.wall} strokeWidth="0.8" />
          ))}
          <path d="M 724 546 H 864" stroke={C.soul} strokeWidth="1.2" />
          {[724, 764, 804, 844, 864].map((x) => (
            <circle key={`post-${x}`} cx={x} cy="546" r="2.4" fill={C.soul} />
          ))}
          <text x="794" y="568" textAnchor="middle" fontSize="11" fontWeight="600" fill={C.soul} style={halo}>{d.tablePavilion[locale]}</text>
          <text x="794" y="582" textAnchor="middle" fontSize="8.5" fill={C.soul} style={halo}>{d.openKitchen[locale]}</text>
          <text x="794" y="596" textAnchor="middle" fontSize="8" fill={C.soul} style={halo}>
            {locale === 'fa' ? 'فاز ۳ · ۵۰۰ م²' : locale === 'es' ? 'Fase 3 · 500 m²' : 'Phase 3 · 500 m²'}
          </text>
        </g>

        {/* Plunge pool with fenced deck */}
        <g data-structure="pool">
          <rect x="906" y="402" width="68" height="226" fill="none" stroke="#2C4F5C" strokeWidth="1.1" strokeDasharray="5 4" />
          <rect x="914" y="420" width="46" height="118" rx="2" fill="#3D6F80" fillOpacity="0.65" stroke="#2C4F5C" strokeWidth="1.4" />
          {[440, 462, 484, 506].map((y) => (
            <path key={y} d={`M 920 ${y} q 7 -4 14 0 t 14 0 t 12 0`} fill="none" stroke="#D8ECF0" strokeWidth="1" opacity="0.65" />
          ))}
          {[436, 458, 480].map((y) => (
            <rect key={`lounger-${y}`} x="966" y={y} width="6" height="16" rx="2" fill="#7A5A3C" />
          ))}
          <text x="940" y="560" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={C.soul} style={halo}>{d.poolLabel[locale]}</text>
          <text x="940" y="573" textAnchor="middle" fontSize="8" fill={C.soul} style={halo}>{d.p3Short[locale]}</text>
        </g>

        {/* Fire courtyard — 8 m circle seated in the 8 × 25 m strip */}
        <g data-structure="fire-court">
          <circle cx="1020" cy="520" r="40" fill="#925742" fillOpacity="0.18" stroke="#6B3F31" strokeWidth="1.3" strokeDasharray="5 4" />
          <circle cx="1020" cy="520" r="33" fill="none" stroke="#6B3F31" strokeWidth="1" opacity="0.7" />
          <circle cx="1020" cy="520" r="26" fill="#925742" fillOpacity="0.25" stroke="#6B3F31" strokeWidth="1.1" />
          {[40, 130, 220, 310].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            return (
              <path
                key={`bench-${angle}`}
                d={`M ${1020 + 36 * Math.cos(rad)} ${520 + 36 * Math.sin(rad)} A 36 36 0 0 1 ${1020 + 36 * Math.cos(rad + 0.9)} ${520 + 36 * Math.sin(rad + 0.9)}`}
                fill="none"
                stroke="#6B3F31"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="1020" cy="520" r="9" fill="#6B3F31" fillOpacity="0.7" />
          <text x="1020" y="458" textAnchor="middle" fontSize="9" fontWeight="600" fill={C.soul} style={halo}>{d.fire[locale]}</text>
          <text x="1020" y="470" textAnchor="middle" fontSize="8" fill={C.soul} style={halo}>{d.fireSub[locale]}</text>
        </g>
      </g>

      {/* Site frames */}
      <rect x="60" y={ROW1_Y} width="1000" height={ROW_H} fill="none" stroke={C.soul} strokeWidth="1.6" />
      <rect x="60" y={ROW2_Y} width="1000" height={ROW_H} fill="none" stroke={C.soul} strokeWidth="1.6" />

      {/* Numbered callouts */}
      <g data-layer="callouts">
        {farmPhaseOneCallouts.map(({ id, label }) => {
          const [cx, cy] = BADGES[id];
          return (
            <g key={id} data-callout={id}>
              <title>{`${number.format(id)} · ${label[locale]}`}</title>
              <circle cx={cx} cy={cy} r="8.5" fill={C.gold} stroke={C.soul} strokeWidth="1.3" />
              <text x={cx} y={cy + 3.6} textAnchor="middle" fontSize="10" fontWeight="700" fill={C.soul}>
                {number.format(id)}
              </text>
            </g>
          );
        })}
      </g>

      {/* Row dimensions — the 200 m strip is drawn in two 100 m rows, each left to right */}
      <g data-layer="dimensions" stroke={C.soul} strokeWidth="1" fill="none">
        <path d="M 60 44 H 1060" />
        <path d="M 60 37 V 51 M 1060 37 V 51" />
        {[160, 260, 360, 460, 560, 660, 760, 860, 960].map((x) => (
          <path key={`tx1-${x}`} d={`M ${x} 40 V 48`} opacity="0.55" />
        ))}
        <path d="M 60 374 H 1060" />
        <path d="M 60 367 V 381 M 1060 367 V 381" />
        {[160, 260, 360, 460, 560, 660, 760, 860, 960].map((x) => (
          <path key={`tx2-${x}`} d={`M ${x} 370 V 378`} opacity="0.55" />
        ))}
        <path d="M 36 70 V 320 M 36 390 V 640" />
        <path d="M 29 70 H 43 M 29 320 H 43 M 29 390 H 43 M 29 640 H 43" />
        {[170, 270, 490, 590].map((y) => (
          <path key={`ty-${y}`} d={`M 32 ${y} H 40`} opacity="0.55" />
        ))}
      </g>
      <g data-layer="chainage" fontSize="9.5" fontWeight="600" fill={C.soul}>
        <text x="60" y="32">{`${number.format(0)} ${d.scaleUnit[locale]}`}</text>
        <text x="1060" y="32" textAnchor="end">{`${number.format(100)} ${d.scaleUnit[locale]}`}</text>
        <text x="60" y="362">{`${number.format(100)} ${d.scaleUnit[locale]}`}</text>
        <text x="1060" y="362" textAnchor="end">{`${number.format(200)} ${d.scaleUnit[locale]}`}</text>
      </g>
      <text x="20" y="195" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.soul} transform="rotate(-90 20 195)">{d.dimY[locale]}</text>
      <text x="20" y="515" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.soul} transform="rotate(-90 20 515)">{d.dimY[locale]}</text>
      <text x="560" y="340" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.soul}>{d.dimX[locale]}</text>
      <text x="560" y="354" textAnchor="middle" fontSize="9" fill={C.soul} opacity="0.75">{d.foldNote[locale]}</text>

      {/* Scale bar and north arrow */}
      <g data-layer="scale">
        {[0, 1, 2, 3].map((index) => (
          <rect key={index} x={60 + index * 50} y="684" width="50" height="7" fill={index % 2 === 0 ? C.soul : C.paper} stroke={C.soul} strokeWidth="0.9" />
        ))}
        {SCALE.map((value, index) => (
          <text key={value} x={60 + index * 50} y="708" textAnchor="middle" fontSize="9" fill={C.soul}>{scaleLabel(value)}</text>
        ))}
      </g>
      <g data-layer="legend" fontSize="9" fill={C.soul}>
        <rect x="400" y="682" width="16" height="10" fill={C.orchard} stroke={C.soul} strokeWidth="0.8" />
        <text x="422" y="691">{d.legendP1[locale]}</text>
        <rect x="540" y="682" width="16" height="10" fill={C.phase2Fill} stroke={C.phase2Ink} strokeWidth="1" strokeDasharray="3 2" />
        <text x="562" y="691">{d.legendP2[locale]}</text>
        <rect x="660" y="682" width="16" height="10" fill={C.phase3Fill} stroke={C.phase2Ink} strokeWidth="1" strokeDasharray="3 2" />
        <rect x="660" y="682" width="16" height="10" fill="url(#farm-phase-one-hatch)" opacity="0.7" />
        <text x="682" y="691">{d.legendP3[locale]}</text>
      </g>
      <g data-layer="north" fill="none" stroke={C.soul} strokeWidth="1.4">
        <path d="M 1094 100 V 68" />
        <path d="M 1094 56 L 1087 76 L 1101 76 Z" fill={C.soul} stroke="none" />
      </g>
      <text x="1094" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.soul}>{d.north[locale]}</text>

      {/* Area and honesty note */}
      <text x="1060" y="692" textAnchor="end" fontSize="11" fontWeight="600" fill={C.soul}>{d.area[locale]}</text>
      <text x="1060" y="708" textAnchor="end" fontSize="9" fill={C.soul} opacity="0.7">{d.notSurvey[locale]}</text>
    </svg>
  );
}
