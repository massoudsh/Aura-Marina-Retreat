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
};

// 10 px = 1 m. Site boundary is 100 × 50 m (1,000 × 500 px) at (60, 60).
const ROWS = [112, 158, 204, 250, 296, 342];
const TREES = [82, 120, 158, 196, 234, 272, 310, 348, 386, 424];
const POLLINATOR = [135, 227, 319];
const QUARTERS = [
  { x: 64, y: 394 },
  { x: 267, y: 394 },
  { x: 64, y: 469 },
  { x: 267, y: 469 },
];
const BED_OFFSETS = [56, 78, 100, 122];
const BADGES: Record<number, [number, number]> = {
  1: [492, 107],
  2: [638, 110],
  3: [504, 226],
  4: [446, 204],
  5: [300, 459],
  6: [448, 135],
  7: [538, 262],
  8: [648, 300],
  9: [744, 146],
  10: [486, 349],
  11: [612, 400],
  12: [646, 340],
  13: [478, 428],
  14: [1040, 142],
  15: [676, 201],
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
      viewBox="0 0 1120 660"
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
      </defs>

      {/* Site plate */}
      <rect x="60" y="60" width="1000" height="500" fill={C.paper} />

      {/* Phase 3 block — hatched, only if approved */}
      <g data-zone="phase-3">
        <rect x="660" y="160" width="400" height="400" fill={C.phase3Fill} />
        <rect x="660" y="160" width="400" height="400" fill="url(#farm-phase-one-hatch)" opacity="0.5" />
        <rect x="660" y="160" width="400" height="400" fill="none" stroke={C.phase2Ink} strokeWidth="1.6" strokeDasharray="9 5" />
      </g>

      {/* Phase 2 — arrival court and poultry orchard, dashed */}
      <g data-zone="arrival">
        <rect x="460" y="410" width="200" height="150" fill={C.phase2Fill} stroke={C.phase2Ink} strokeWidth="1.6" strokeDasharray="7 5" />
      </g>
      <g data-zone="hens">
        <rect x="760" y="60" width="300" height="100" fill={C.phase2Fill} stroke={C.phase2Ink} strokeWidth="1.6" strokeDasharray="7 5" />
        <rect x="774" y="70" width="240" height="80" fill="none" stroke={C.phase2Ink} strokeWidth="1" strokeDasharray="3 4" opacity="0.65" />
      </g>

      {/* Phase 1 — built now */}
      <g data-zone="orchard">
        <rect x="60" y="60" width="400" height="300" fill={C.orchard} />
      </g>
      <g data-zone="garden">
        <rect x="60" y="360" width="400" height="175" fill={C.garden} />
      </g>
      <g data-zone="water">
        <rect x="460" y="60" width="200" height="175" fill={C.water} />
      </g>
      <g data-zone="hub">
        <rect x="470" y="240" width="190" height="120" fill={C.hub} />
      </g>
      <g data-zone="workshop">
        <rect x="660" y="60" width="100" height="100" fill={C.workshop} />
        <line x1="660" y1="110" x2="760" y2="110" stroke={C.soul} strokeWidth="1" opacity="0.25" />
        <line x1="710" y1="60" x2="710" y2="160" stroke={C.soul} strokeWidth="1" opacity="0.25" />
      </g>

      {/* 10 m grid */}
      <g stroke={C.soul} strokeWidth="1" opacity="0.09" aria-hidden="true">
        {[160, 260, 360, 560, 660, 760, 860, 960].map((x) => (
          <line key={`gx-${x}`} x1={x} y1="60" x2={x} y2="560" />
        ))}
        {[160, 260, 360, 460].map((y) => (
          <line key={`gy-${y}`} x1="60" y1={y} x2="1060" y2={y} />
        ))}
      </g>

      {/* Phase 2 discovery trail */}
      <g data-layer="trail" fill="none">
        <path d="M 660 436 H 1046" stroke={C.phase2Ink} strokeWidth="4" strokeDasharray="9 6" strokeLinecap="round" opacity="0.9" />
        <text x="700" y="428" fontSize="8.5" fill={C.soul} style={halo}>
          {locale === 'fa' ? 'مسیر کشف · فاز ۲' : locale === 'es' ? 'Sendero · fase 2' : 'Discovery trail · Phase 2'}
        </text>
      </g>

      {/* Phase 1 service track */}
      <g data-layer="track" fill="none" strokeLinejoin="round">
        <path d="M 462 560 V 385 H 702 V 160" stroke={C.trackEdge} strokeWidth="11" opacity="0.55" />
        <path d="M 462 560 V 385 H 702 V 160" stroke={C.track} strokeWidth="7.5" />
        <path d="M 575 385 V 360" stroke={C.trackEdge} strokeWidth="8" opacity="0.45" />
        <path d="M 575 385 V 360" stroke={C.track} strokeWidth="5" />
        <path d="M 462 470 H 446" stroke={C.trackEdge} strokeWidth="8" opacity="0.45" />
        <path d="M 462 470 H 446" stroke={C.track} strokeWidth="5" />
        <text x="636" y="374" textAnchor="middle" fontSize="9" fill={C.soul} style={halo}>
          {d.track[locale]}
        </text>
        <rect x="452" y="556" width="20" height="8" fill={C.track} stroke={C.trackEdge} strokeWidth="1.3" />
        <rect x="548" y="556" width="24" height="8" fill={C.phase2Fill} stroke={C.phase2Ink} strokeWidth="1.3" strokeDasharray="3 2" />
        <text x="448" y="581" textAnchor="end" fontSize="9" fill={C.soul}>
          {d.gate[locale]}
        </text>
        <text x="562" y="581" textAnchor="middle" fontSize="9" fill={C.phase2Ink}>
          {locale === 'fa' ? 'دروازهٔ مهمان · فاز ۲' : locale === 'es' ? 'Portón de invitados · fase 2' : 'Guest gate · Phase 2'}
        </text>
      </g>

      {/* Water court — Phase 1 capture, Phase 3 pond and pergola */}
      <g data-detail="water">
        <text x="468" y="78" fontSize="12.5" fontWeight="600" fill="#FBF7EC" style={haloDark}>{d.waterCourt[locale]}</text>
        <text x="468" y="92" fontSize="9.5" fill="#FBF7EC" style={haloDark}>{locale === 'fa' ? '۳۵۰ م²' : '350 m²'}</text>

        <ellipse cx="602" cy="86" rx="42" ry="14" fill={C.pond} fillOpacity="0.38" stroke="#F7F3EA" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="602" y="89" textAnchor="middle" fontSize="7.5" fill="#FBF7EC" style={haloDark}>
          {locale === 'fa' ? 'فاز ۳' : locale === 'es' ? 'Fase 3' : 'Phase 3'}
        </text>

        <rect x="468" y="122" width="104" height="56" rx="3" fill="#2F4B49" opacity="0.55" />
        <circle cx="492" cy="150" r="20" fill="#2E4F59" stroke="#F7F3EA" strokeWidth="1.5" />
        <circle cx="544" cy="150" r="20" fill="#2E4F59" stroke="#F7F3EA" strokeWidth="1.5" />
        <circle cx="492" cy="150" r="5" fill="#D8ECF0" opacity="0.75" />
        <circle cx="544" cy="150" r="5" fill="#D8ECF0" opacity="0.75" />

        <rect x="584" y="122" width="64" height="44" rx="3" fill="#2F4B49" opacity="0.55" />
        <circle cx="602" cy="144" r="9" fill="#D8ECF0" opacity="0.85" stroke="#2E4F59" strokeWidth="1.2" />
        <circle cx="630" cy="144" r="9" fill={C.gold} opacity="0.9" stroke="#2E4F59" strokeWidth="1.2" />

        <rect x="468" y="198" width="72" height="18" rx="2" fill="#2F4B49" />
        {[474, 488, 502, 516, 530].map((x) => (
          <rect key={x} x={x} y="201" width="8" height="12" fill={C.gold} stroke={C.soul} strokeWidth="0.6" />
        ))}
        <text x="544" y="212" fontSize="9" fill="#FBF7EC" style={haloDark}>{locale === 'fa' ? 'کلکتور' : locale === 'es' ? 'Colector' : 'Manifold'}</text>

        {/* Phase 3 shade pergola, dashed */}
        <rect x="596" y="186" width="56" height="36" fill="none" stroke="#F7F3EA" strokeWidth="1.2" strokeDasharray="4 3" />
        {[606, 616, 626, 636, 646].map((x) => (
          <line key={x} x1={x} y1="186" x2={x} y2="222" stroke="#F7F3EA" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />
        ))}
        <text x="624" y="232" textAnchor="middle" fontSize="7.5" fill="#FBF7EC" style={haloDark}>
          {locale === 'fa' ? 'فاز ۳' : locale === 'es' ? 'Fase 3' : 'Phase 3'}
        </text>
      </g>

      {/* Irrigation mains and dripper lines */}
      <g data-detail="irrigation" fill="none" stroke={C.pipe} strokeWidth="1.4" strokeDasharray="4 3" opacity="0.95">
        <path d="M 474 216 V 230 H 446" />
        <path d="M 446 102 V 459" />
        {ROWS.map((y) => (
          <path key={`row-${y}`} d={`M 446 ${y} H 74`} strokeDasharray="3 4" strokeWidth="1.2" />
        ))}
        <path d="M 159 456 V 451" strokeWidth="1.2" />
        <path d="M 159 462 V 469" strokeWidth="1.2" />
        <path d="M 361 456 V 451" strokeWidth="1.2" />
        <path d="M 361 462 V 469" strokeWidth="1.2" />
      </g>

      {/* Orchard — 60 trees in 6 rows of 10, pollinator strips */}
      <g data-detail="orchard">
        {POLLINATOR.map((y) => (
          <g key={`pollinator-${y}`}>
            <rect x="72" y={y - 2.5} width="360" height="5" rx="2.5" fill="#D7DD9C" stroke="#9AA56A" strokeWidth="0.6" />
            {Array.from({ length: 10 }, (_, index) => (
              <circle key={index} cx={82 + index * 36} cy={y} r="1.5" fill="#F2E8A8" />
            ))}
          </g>
        ))}
        {ROWS.map((y) =>
          TREES.map((x) => (
            <g key={`tree-${x}-${y}`} data-tree="">
              <circle cx={x} cy={y} r="8.5" fill="#243520" />
              <circle cx={x - 2} cy={y - 2.5} r="4.2" fill="#7D9A66" opacity="0.9" />
            </g>
          )),
        )}
      </g>

      {/* Four-quarter kitchen garden — 16 raised beds around a cross channel */}
      <g data-detail="garden">
        {QUARTERS.map((quarter, qIndex) =>
          BED_OFFSETS.map((offset, bedIndex) => (
            <g key={`bed-${qIndex}-${bedIndex}`} data-bed="">
              <rect x={quarter.x + offset} y={quarter.y} width="12" height="57" rx="1" fill="#D8C7A4" stroke="#6F5D45" strokeWidth="0.8" />
              <rect
                x={quarter.x + offset + 2.5}
                y={quarter.y + 2.5}
                width="7"
                height="44"
                rx="0.8"
                fill={(qIndex + bedIndex) % 2 === 0 ? '#7D975C' : '#8AA466'}
              />
            </g>
          )),
        )}
        <rect x="62" y="456" width="396" height="6" fill="#4F7F8C" />
        <rect x="257" y="392" width="6" height="139" fill="#4F7F8C" />
        <circle cx="260" cy="459" r="9" fill="#4F7F8C" stroke="#D8ECF0" strokeWidth="1" />
      </g>

      {/* Staff hub */}
      <g data-detail="hub">
        <text x="474" y="251" fontSize="8.5" fontWeight="700" letterSpacing="0.07em" fill={C.soul}>
          {locale === 'fa' ? 'مرکز کارکنان · فاز ۱' : locale === 'es' ? 'NÚCLEO DE PERSONAL · FASE 1' : 'STAFF HUB · PHASE 1'}
        </text>
        <rect x="486" y="264" width="30" height="40" rx="2" fill="#D6E2D2" stroke="#3F5B47" strokeWidth="1.1" />
        <path d="M 486 272 L 516 272 M 486 280 L 516 280 M 486 288 L 516 288 M 486 296 L 516 296" stroke="#3F5B47" strokeWidth="0.7" strokeDasharray="2 2" />
        <text x="524" y="282" fontSize="9" fontWeight="600" fill={C.soul}>{d.nursery[locale]}</text>
        <text x="524" y="294" fontSize="7.5" fill={C.soul} opacity="0.8">{locale === 'fa' ? '۳ × ۴ متر' : '3 × 4 m'}</text>

        {[570, 596, 622].map((x) => (
          <g key={x}>
            <rect x={x} y="264" width="22" height="26" fill="#7E6A4E" stroke={C.soul} strokeWidth="0.9" />
            <path d={`M ${x} 272 H ${x + 22} M ${x} 280 H ${x + 22}`} stroke={C.soul} strokeWidth="0.6" opacity="0.45" />
          </g>
        ))}
        <text x="570" y="304" fontSize="9.5" fontWeight="600" fill={C.soul}>{d.compost[locale]}</text>
        <text x="570" y="316" fontSize="7.5" fill={C.soul} opacity="0.8">{locale === 'fa' ? '۳ حجره · ۱٫۲ م³' : locale === 'es' ? '3 módulos · 1,2 m³' : '3 bays · 1.2 m³'}</text>

        <rect x="486" y="328" width="12" height="12" rx="1.5" fill="#D8ECF0" stroke="#2E4F59" strokeWidth="1.1" />
        <circle cx="492" cy="332" r="2" fill="#2E4F59" />
        <text x="504" y="337" fontSize="9.5" fontWeight="600" fill={C.soul}>{locale === 'fa' ? 'شست‌وشو' : locale === 'es' ? 'Lavamanos' : 'Handwash'}</text>

        <line x1="577" y1="326" x2="577" y2="348" stroke={C.soul} strokeWidth="1.2" />
        <line x1="570" y1="331" x2="584" y2="331" stroke={C.soul} strokeWidth="1.1" />
        <circle cx="577" cy="325" r="3.6" fill="none" stroke={C.soul} strokeWidth="1.2" />
        <text x="589" y="337" fontSize="9.5" fontWeight="600" fill={C.soul}>{d.weather[locale]}</text>
      </g>

      {/* Existing workshop */}
      <g data-detail="workshop">
        <text x="710" y="103" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#FBF7EC" style={haloDark}>{d.workshop[locale]}</text>
        <text x="710" y="117" textAnchor="middle" fontSize="8.5" fill="#FBF7EC" style={haloDark}>{d.workshopNote[locale]}</text>
        <text x="710" y="131" textAnchor="middle" fontSize="7.5" fill="#FBF7EC" style={haloDark} opacity="0.9">{locale === 'fa' ? 'انبار ابزار' : locale === 'es' ? 'Almacén de aperos' : 'Tool store'}</text>
      </g>

      {/* Arrival court (Phase 2) */}
      <g data-detail="arrival">
        <text x="560" y="506" textAnchor="middle" fontSize="12" fontWeight="600" fill={C.soul}>{d.arrival[locale]}</text>
        <text x="560" y="521" textAnchor="middle" fontSize="8.5" fontWeight="700" letterSpacing="0.14em" fill={C.phase2Ink}>{d.arrivalSub[locale]}</text>
      </g>

      {/* Poultry orchard (Phase 2) */}
      <g data-detail="hens">
        <text x="900" y="108" textAnchor="middle" fontSize="12" fontWeight="600" fill={C.soul}>{d.hens[locale]}</text>
        <text x="900" y="123" textAnchor="middle" fontSize="8.5" fontWeight="700" letterSpacing="0.14em" fill={C.phase2Ink}>{d.hensSub[locale]}</text>
      </g>

      {/* Phase 3 elements — only if approved */}
      <g data-detail="phase3">
        <text x="720" y="184" fontSize="9.5" fontWeight="700" letterSpacing="0.06em" fill={C.soul} style={halo}>{d.p3Title[locale]}</text>

        <rect x="790" y="196" width="220" height="154" rx="2" fill={C.gold} fillOpacity="0.42" stroke="#7A6547" strokeWidth="1.3" strokeDasharray="6 4" />
        {[812, 834, 856, 878, 900, 922, 944, 966, 988].map((x) => (
          <line key={x} x1={x} y1="196" x2={x} y2="350" stroke="#7A6547" strokeWidth="1" opacity="0.45" />
        ))}
        <rect x="820" y="300" width="160" height="12" rx="4" fill="#6B4F35" opacity="0.6" />
        <text x="900" y="262" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={C.soul} style={halo}>
          {locale === 'fa' ? 'پاویون سفره' : locale === 'es' ? 'Pabellón de la mesa' : 'Table pavilion'}
        </text>
        <text x="900" y="276" textAnchor="middle" fontSize="8.5" fill={C.soul} style={halo}>
          {locale === 'fa' ? 'و آشپزخانهٔ باز' : locale === 'es' ? 'y cocina abierta' : '& open kitchen'}
        </text>

        <text x="900" y="392" textAnchor="middle" fontSize="12" fontWeight="600" fill={C.soul} style={halo}>
          {locale === 'fa' ? 'باغ بازی · ۷۵۰ م²' : locale === 'es' ? 'Jardín de juego · 750 m²' : 'Play garden · 750 m²'}
        </text>
        <text x="900" y="406" textAnchor="middle" fontSize="8.5" fill={C.soul} style={halo}>
          {locale === 'fa' ? 'پدل · هزارتو · صخره · والیبال' : locale === 'es' ? 'pádel · laberinto · roca · voleibol' : 'padel · maze · boulder · volleyball'}
        </text>

        <circle cx="795" cy="505" r="40" fill="#925742" fillOpacity="0.32" stroke="#6B3F31" strokeWidth="1.5" strokeDasharray="5 4" />
        <circle cx="795" cy="505" r="9" fill="#6B3F31" fillOpacity="0.55" />
        <text x="795" y="451" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={C.soul} style={halo}>{d.fire[locale]}</text>

        <rect x="862" y="466" width="190" height="86" rx="3" fill="#3D6F80" fillOpacity="0.6" stroke="#2C4F5C" strokeWidth="1.3" strokeDasharray="6 4" />
        <path d="M 880 490 q 14 -7 28 0 t 28 0 t 28 0 t 28 0" fill="none" stroke="#D8ECF0" strokeWidth="1.2" opacity="0.7" />
        <path d="M 880 498 q 14 -7 28 0 t 28 0 t 28 0 t 28 0" fill="none" stroke="#D8ECF0" strokeWidth="1.2" opacity="0.5" />
        <text x="957" y="520" textAnchor="middle" fontSize="11" fontWeight="600" fill="#FBF7EC" style={haloDark}>
          {locale === 'fa' ? 'استخر کوچک' : locale === 'es' ? 'Piscina' : 'Plunge pool'}
        </text>
        <text x="957" y="535" textAnchor="middle" fontSize="8" fill="#FBF7EC" style={haloDark}>
          {locale === 'fa' ? 'فاز ۳' : locale === 'es' ? 'Fase 3' : 'Phase 3'}
        </text>
      </g>

      {/* Zone labels — orchard and garden */}
      <g data-detail="labels">
        <text x="70" y="80" fontSize="12.5" fontWeight="600" fill="#FBF7EC" style={haloDark}>{d.orchard[locale]}</text>
        <text x="70" y="94" fontSize="8.5" fill="#FBF7EC" style={haloDark}>{d.orchardSub[locale]}</text>
        <text x="70" y="375" fontSize="12.5" fontWeight="600" fill="#FBF7EC" style={haloDark}>{d.garden[locale]}</text>
        <text x="70" y="388" fontSize="8.5" fill="#FBF7EC" style={haloDark}>{d.gardenSub[locale]}</text>
      </g>

      {/* Site frame */}
      <rect x="60" y="60" width="1000" height="500" fill="none" stroke={C.soul} strokeWidth="1.6" />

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

      {/* Dimensions */}
      <g data-layer="dimensions" stroke={C.soul} strokeWidth="1" fill="none">
        <path d="M 60 38 H 1060" />
        <path d="M 60 31 V 45 M 1060 31 V 45" />
        {[160, 260, 360, 460, 560, 660, 760, 860, 960].map((x) => (
          <path key={`tx-${x}`} d={`M ${x} 34 V 42`} opacity="0.55" />
        ))}
        <path d="M 34 60 V 560" />
        <path d="M 27 60 H 41 M 27 560 H 41" />
        {[160, 260, 360, 460].map((y) => (
          <path key={`ty-${y}`} d={`M 30 ${y} H 38`} opacity="0.55" />
        ))}
      </g>
      <text x="560" y="28" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.soul}>{d.dimX[locale]}</text>
      <text x="20" y="310" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.soul} transform="rotate(-90 20 310)">{d.dimY[locale]}</text>

      {/* Scale bar and north arrow */}
      <g data-layer="scale">
        {[0, 1, 2, 3].map((index) => (
          <rect key={index} x={60 + index * 50} y="612" width="50" height="7" fill={index % 2 === 0 ? C.soul : C.paper} stroke={C.soul} strokeWidth="0.9" />
        ))}
        {SCALE.map((value, index) => (
          <text key={value} x={60 + index * 50} y="636" textAnchor="middle" fontSize="9" fill={C.soul}>{scaleLabel(value)}</text>
        ))}
      </g>
      <g data-layer="north" fill="none" stroke={C.soul} strokeWidth="1.4">
        <path d="M 1088 132 V 82" />
        <path d="M 1088 66 L 1081 86 L 1095 86 Z" fill={C.soul} stroke="none" />
      </g>
      <text x="1088" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.soul}>{d.north[locale]}</text>

      {/* Area and honesty note */}
      <text x="1062" y="606" textAnchor="end" fontSize="11" fontWeight="600" fill={C.soul}>{d.area[locale]}</text>
      <text x="1062" y="622" textAnchor="end" fontSize="9" fill={C.soul} opacity="0.7">{d.notSurvey[locale]}</text>
    </svg>
  );
}
