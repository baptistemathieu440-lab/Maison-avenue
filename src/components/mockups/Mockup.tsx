/**
 * Aperçus originaux dessinés en SVG (aucune ressource externe, aucun droit tiers).
 * Ils servent de visuels temporaires : renseignez `visual.image` dans le catalogue
 * pour les remplacer par vos propres photos ou mockups.
 *
 * Tous les noms affichés dans ces maquettes sont fictifs.
 */
import type { ReactNode } from "react";
import type { MockupKind } from "./types";

const C = {
  ivory: "#F8F6F1",
  beige: "#EAE3D8",
  beigeSoft: "#F1ECE4",
  taupe: "#8C8174",
  slate: "#50677D",
  night: "#1D2D40",
  white: "#FFFFFF",
  line: "#DDD5C8",
};

const SERIF = "var(--font-serif)";
const SANS = "var(--font-sans)";

type SheetProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
  fill?: string;
  children?: ReactNode;
};

/** Feuille de papier avec ombre douce (deux rectangles décalés, sans filtre). */
function Sheet({ x, y, w, h, rotate = 0, fill = C.white, children }: SheetProps) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g transform={`rotate(${rotate} ${cx} ${cy})`}>
      <rect x={x + 4} y={y + 8} width={w} height={h} fill={C.night} opacity={0.05} rx={2} />
      <rect x={x + 1} y={y + 2} width={w} height={h} fill={C.night} opacity={0.05} rx={2} />
      <rect x={x} y={y} width={w} height={h} fill={fill} rx={2} />
      <g transform={`translate(${x} ${y})`}>{children}</g>
    </g>
  );
}

/** Lignes de texte simulées. */
function Lines({
  x,
  y,
  widths,
  gap = 9,
  h = 3,
  color = C.line,
}: {
  x: number;
  y: number;
  widths: number[];
  gap?: number;
  h?: number;
  color?: string;
}) {
  return (
    <g>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={color} />
      ))}
    </g>
  );
}

function T({
  x,
  y,
  size,
  children,
  serif,
  color = C.night,
  weight = 400,
  anchor = "start",
  spacing = 0,
}: {
  x: number;
  y: number;
  size: number;
  children: ReactNode;
  serif?: boolean;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  spacing?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={color}
      fontWeight={weight}
      textAnchor={anchor}
      letterSpacing={spacing}
      style={{ fontFamily: serif ? SERIF : SANS }}
    >
      {children}
    </text>
  );
}

// ───────────────────────── Scènes ─────────────────────────

function Identity() {
  return (
    <>
      <rect width="800" height="600" fill={C.beige} />
      <Sheet x={90} y={70} w={300} h={424} rotate={-4}>
        <rect width="300" height="170" fill={C.night} />
        <T x={28} y={60} size={11} color={C.beige} spacing={3} weight={600}>
          ATELIER LUNE
        </T>
        <T x={28} y={122} size={34} serif color={C.ivory}>
          Céramiques
        </T>
        <T x={28} y={152} size={34} serif color={C.ivory}>
          façonnées main
        </T>
        <T x={28} y={210} size={9} color={C.taupe} spacing={2} weight={600}>
          L&apos;ATELIER
        </T>
        <Lines x={28} y={224} widths={[240, 228, 236, 180]} />
        <T x={28} y={290} size={9} color={C.taupe} spacing={2} weight={600}>
          TARIFS
        </T>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={28} y={304 + i * 28} width={140} height={3} rx={1.5} fill={C.line} />
            <T x={272} y={310 + i * 28} size={11} anchor="end" serif>
              {["45 €", "80 €", "120 €"][i]}
            </T>
            <line x1={28} x2={272} y1={318 + i * 28} y2={318 + i * 28} stroke={C.line} strokeWidth={0.8} />
          </g>
        ))}
        <circle cx={260} cy={396} r={12} fill="none" stroke={C.taupe} strokeWidth={1} />
      </Sheet>
      <Sheet x={440} y={110} w={230} h={130} rotate={3} fill={C.night}>
        <circle cx={40} cy={44} r={16} fill="none" stroke={C.beige} strokeWidth={1.2} />
        <T x={40} y={49} size={13} serif color={C.beige} anchor="middle">
          L
        </T>
        <T x={24} y={100} size={9} color={C.beige} spacing={2.5} weight={600}>
          ATELIER LUNE
        </T>
      </Sheet>
      <Sheet x={460} y={270} w={230} h={130} rotate={-2}>
        <T x={22} y={40} size={18} serif>
          Inès Moreau
        </T>
        <T x={22} y={58} size={8} color={C.taupe} spacing={1.5} weight={600}>
          CÉRAMISTE
        </T>
        <Lines x={22} y={84} widths={[120, 100, 130]} gap={10} />
      </Sheet>
      {[C.night, C.slate, C.taupe, C.beige, C.ivory].map((c, i) => (
        <g key={c}>
          <circle cx={480 + i * 44} cy={470} r={17} fill={c} stroke={C.line} strokeWidth={1} />
        </g>
      ))}
      <T x={480 - 17} y={516} size={9} color={C.taupe} spacing={2} weight={600}>
        PALETTE
      </T>
    </>
  );
}

function Social() {
  const tiles = [
    { bg: C.night, fg: C.ivory, title: "Prendre", sub: "le temps" },
    { bg: C.beige, fg: C.night, title: "Planning", sub: "de la semaine" },
    { bg: C.ivory, fg: C.night, title: "03", sub: "conseils posture" },
    { bg: C.slate, fg: C.ivory, title: "Nouveau", sub: "cours du soir" },
    { bg: C.ivory, fg: C.night, title: "Respirer", sub: "avant tout" },
    { bg: C.night, fg: C.beige, title: "Samedi", sub: "atelier découverte" },
    { bg: C.beige, fg: C.night, title: "Équilibre", sub: "au quotidien" },
    { bg: C.ivory, fg: C.slate, title: "« Bouger", sub: "en douceur »" },
    { bg: C.taupe, fg: C.ivory, title: "Merci", sub: "à bientôt" },
  ];
  const size = 150;
  const gap = 10;
  const ox = (800 - (size * 3 + gap * 2)) / 2;
  const oy = (600 - (size * 3 + gap * 2)) / 2;
  return (
    <>
      <rect width="800" height="600" fill={C.beigeSoft} />
      {tiles.map((t, i) => {
        const x = ox + (i % 3) * (size + gap);
        const y = oy + Math.floor(i / 3) * (size + gap);
        return (
          <g key={i}>
            <rect x={x + 1} y={y + 3} width={size} height={size} fill={C.night} opacity={0.05} />
            <rect x={x} y={y} width={size} height={size} fill={t.bg} />
            <T x={x + 18} y={y + 30} size={7} color={t.fg} spacing={2} weight={600}>
              STUDIO ÉQUILIBRE
            </T>
            <T x={x + 18} y={y + 98} size={26} serif color={t.fg}>
              {t.title}
            </T>
            <T x={x + 18} y={y + 122} size={11} color={t.fg}>
              {t.sub}
            </T>
          </g>
        );
      })}
    </>
  );
}

function Menu() {
  const sections = [
    { title: "Entrées", items: [["Burrata, tomates anciennes", "12"], ["Velouté de saison", "9"]] },
    { title: "Plats", items: [["Dorade rôtie, fenouil", "24"], ["Risotto aux cèpes", "21"], ["Agneau, jus au thym", "26"]] },
    { title: "Desserts", items: [["Tarte citron meringuée", "9"], ["Mousse au chocolat", "8"]] },
  ];
  let y = 150;
  return (
    <>
      <rect width="800" height="600" fill={C.beige} />
      <Sheet x={150} y={40} w={360} h={520}>
        <T x={180} y={62} size={9} anchor="middle" color={C.taupe} spacing={3} weight={600}>
          BISTROT MÉDITERRANÉEN
        </T>
        <T x={180} y={104} size={38} serif anchor="middle">
          Maison Olive
        </T>
        <line x1={150} x2={210} y1={122} y2={122} stroke={C.taupe} strokeWidth={1} />
        {sections.map((s) => {
          const startY = y;
          y += 34 + s.items.length * 30 + 12;
          return (
            <g key={s.title}>
              <T x={40} y={startY + 14} size={10} color={C.slate} spacing={2.5} weight={600}>
                {s.title.toUpperCase()}
              </T>
              {s.items.map(([name, price], j) => (
                <g key={name}>
                  <T x={40} y={startY + 42 + j * 30} size={14} serif>
                    {name}
                  </T>
                  <T x={320} y={startY + 42 + j * 30} size={13} anchor="end" serif>
                    {price}
                  </T>
                </g>
              ))}
            </g>
          );
        })}
      </Sheet>
      {/* Version smartphone */}
      <g transform="rotate(4 620 330)">
        <rect x={545} y={180} width={150} height={300} rx={22} fill={C.night} opacity={0.08} transform="translate(4 8)" />
        <rect x={545} y={180} width={150} height={300} rx={22} fill={C.night} />
        <rect x={553} y={190} width={134} height={280} rx={16} fill={C.ivory} />
        <T x={620} y={228} size={16} serif anchor="middle">
          Maison Olive
        </T>
        <T x={566} y={258} size={7} color={C.slate} spacing={2} weight={600}>
          ENTRÉES
        </T>
        <Lines x={566} y={268} widths={[90, 70]} gap={12} />
        <T x={566} y={310} size={7} color={C.slate} spacing={2} weight={600}>
          PLATS
        </T>
        <Lines x={566} y={320} widths={[96, 80, 88]} gap={12} />
        <T x={566} y={374} size={7} color={C.slate} spacing={2} weight={600}>
          DESSERTS
        </T>
        <Lines x={566} y={384} widths={[84, 72]} gap={12} />
      </g>
    </>
  );
}

function CvSheet({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return (
    <Sheet x={x} y={y} w={340} h={480} rotate={rotate}>
      <rect width="112" height="480" fill={C.night} />
      <circle cx={56} cy={70} r={30} fill={C.slate} />
      <T x={56} y={77} size={20} serif anchor="middle" color={C.ivory}>
        CV
      </T>
      <T x={18} y={136} size={7} color={C.beige} spacing={2} weight={600}>
        CONTACT
      </T>
      <Lines x={18} y={146} widths={[70, 60, 74]} gap={10} color={C.slate} />
      <T x={18} y={200} size={7} color={C.beige} spacing={2} weight={600}>
        COMPÉTENCES
      </T>
      {[64, 52, 70, 44].map((w, i) => (
        <g key={i}>
          <rect x={18} y={212 + i * 18} width={76} height={3} rx={1.5} fill={C.night} stroke={C.slate} strokeWidth={0.5} />
          <rect x={18} y={212 + i * 18} width={w} height={3} rx={1.5} fill={C.beige} />
        </g>
      ))}
      <T x={18} y={310} size={7} color={C.beige} spacing={2} weight={600}>
        LANGUES
      </T>
      <Lines x={18} y={320} widths={[50, 58]} gap={10} color={C.slate} />
      <T x={134} y={64} size={24} serif>
        Claire Vasseur
      </T>
      <T x={134} y={84} size={8} color={C.slate} spacing={2} weight={600}>
        CHEFFE DE PROJET NUMÉRIQUE
      </T>
      <line x1={134} x2={316} y1={100} y2={100} stroke={C.line} />
      <T x={134} y={126} size={7} color={C.taupe} spacing={2} weight={600}>
        PROFIL
      </T>
      <Lines x={134} y={136} widths={[180, 170, 120]} gap={9} />
      <T x={134} y={190} size={7} color={C.taupe} spacing={2} weight={600}>
        EXPÉRIENCE
      </T>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <T x={134} y={212 + i * 70} size={11} serif>
            {["Cheffe de projet", "Coordinatrice", "Assistante projet"][i]}
          </T>
          <T x={316} y={212 + i * 70} size={7} color={C.taupe} anchor="end">
            {["2022 — auj.", "2019 — 2022", "2017 — 2019"][i]}
          </T>
          <Lines x={134} y={222 + i * 70} widths={[176, 160, 120]} gap={9} />
        </g>
      ))}
      <T x={134} y={428} size={7} color={C.taupe} spacing={2} weight={600}>
        FORMATION
      </T>
      <Lines x={134} y={438} widths={[150, 110]} gap={9} />
    </Sheet>
  );
}

function Cv() {
  return (
    <>
      <rect width="800" height="600" fill={C.beigeSoft} />
      <CvSheet x={230} y={60} />
    </>
  );
}

function Career() {
  return (
    <>
      <rect width="800" height="600" fill={C.beige} />
      <Sheet x={420} y={110} w={300} h={400} rotate={5}>
        <T x={30} y={50} size={15} serif>
          Claire Vasseur
        </T>
        <Lines x={30} y={64} widths={[110, 90]} gap={9} />
        <T x={30} y={128} size={8} color={C.slate} spacing={2} weight={600}>
          OBJET : CANDIDATURE
        </T>
        <Lines x={30} y={150} widths={[240, 236, 230, 180, 0, 240, 238, 220, 160, 0, 240, 200]} gap={11} />
        <T x={30} y={330} size={13} serif>
          Bien cordialement,
        </T>
      </Sheet>
      <Sheet x={540} y={400} w={200} h={130} rotate={-3}>
        <T x={16} y={26} size={8} color={C.slate} spacing={2} weight={600}>
          SUIVI DES CANDIDATURES
        </T>
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <line x1={16} x2={184} y1={40 + r * 20} y2={40 + r * 20} stroke={C.line} />
            <rect x={16} y={47 + r * 20} width={60} height={3} rx={1.5} fill={C.line} />
            <rect
              x={140}
              y={45 + r * 20}
              width={44}
              height={8}
              rx={4}
              fill={[C.beige, C.slate, C.beige, C.night][r]}
              opacity={r % 2 ? 0.8 : 1}
            />
          </g>
        ))}
      </Sheet>
      <CvSheet x={90} y={60} rotate={-3} />
    </>
  );
}

function Budget() {
  const bars = [62, 80, 54, 90, 70, 48];
  return (
    <>
      <rect width="800" height="600" fill={C.beigeSoft} />
      <Sheet x={80} y={70} w={640} h={460}>
        <T x={40} y={56} size={9} color={C.taupe} spacing={3} weight={600}>
          BUDGET MENSUEL
        </T>
        <T x={40} y={96} size={34} serif>
          Mois de mars
        </T>
        {[
          ["Revenus", "2 450 €"],
          ["Dépenses", "1 870 €"],
          ["Épargne", "380 €"],
        ].map(([label, value], i) => (
          <g key={label}>
            <rect x={40 + i * 190} y={124} width={170} height={74} fill={i === 2 ? C.night : C.ivory} />
            <T x={56 + i * 190} y={150} size={8} color={i === 2 ? C.beige : C.taupe} spacing={2} weight={600}>
              {label.toUpperCase()}
            </T>
            <T x={56 + i * 190} y={182} size={24} serif color={i === 2 ? C.ivory : C.night}>
              {value}
            </T>
          </g>
        ))}
        <T x={40} y={240} size={8} color={C.taupe} spacing={2} weight={600}>
          DÉPENSES PAR CATÉGORIE
        </T>
        {bars.map((b, i) => (
          <g key={i}>
            <rect x={40} y={256 + i * 28} width={260} height={10} fill={C.ivory} />
            <rect x={40} y={256 + i * 28} width={(b / 100) * 260} height={10} fill={i === 3 ? C.slate : C.taupe} opacity={i === 3 ? 1 : 0.55} />
          </g>
        ))}
        <T x={340} y={240} size={8} color={C.taupe} spacing={2} weight={600}>
          OBJECTIFS
        </T>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={340} y={256 + i * 52} width={14} height={14} fill="none" stroke={C.taupe} />
            {i === 0 && <path d={`M343 ${263} l3 4 l6 -8`} stroke={C.night} strokeWidth={1.6} fill="none" />}
            <Lines x={366} y={258 + i * 52} widths={[200, 140]} gap={10} />
          </g>
        ))}
      </Sheet>
    </>
  );
}

function BusinessPlan() {
  return (
    <>
      <rect width="800" height="600" fill={C.beige} />
      <Sheet x={110} y={70} w={300} h={424} rotate={-3} fill={C.night}>
        <T x={30} y={60} size={9} color={C.beige} spacing={3} weight={600}>
          MODÈLE
        </T>
        <T x={30} y={300} size={42} serif color={C.ivory}>
          Business
        </T>
        <T x={30} y={346} size={42} serif color={C.ivory}>
          Plan
        </T>
        <line x1={30} x2={90} y1={372} y2={372} stroke={C.taupe} />
      </Sheet>
      <Sheet x={400} y={90} w={300} h={424} rotate={2}>
        <T x={30} y={58} size={9} color={C.taupe} spacing={3} weight={600}>
          SOMMAIRE
        </T>
        {["Le projet", "Le marché", "L'offre", "Stratégie commerciale", "Prévisionnel"].map((s, i) => (
          <g key={s}>
            <T x={30} y={100 + i * 40} size={16} serif>
              {`0${i + 1}`}
            </T>
            <T x={66} y={100 + i * 40} size={15} serif>
              {s}
            </T>
            <line x1={30} x2={270} y1={112 + i * 40} y2={112 + i * 40} stroke={C.line} />
          </g>
        ))}
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x={30} y={326 + r * 18} width={240} height={14} fill={r === 0 ? C.beige : C.ivory} />
            <rect x={36} y={331 + r * 18} width={60} height={3} rx={1.5} fill={r === 0 ? C.taupe : C.line} />
          </g>
        ))}
      </Sheet>
    </>
  );
}

function SalesTracker() {
  const months = [40, 52, 48, 66, 72, 60, 84, 90, 78, 96, 88, 104];
  return (
    <>
      <rect width="800" height="600" fill={C.beigeSoft} />
      <Sheet x={70} y={70} w={660} h={460}>
        <rect width="660" height="56" fill={C.night} />
        <T x={30} y={35} size={10} color={C.ivory} spacing={3} weight={600}>
          SUIVI DES VENTES
        </T>
        <T x={630} y={35} size={10} color={C.beige} anchor="end">
          Tableau de bord annuel
        </T>
        {[
          ["Chiffre d'affaires", "48 200 €"],
          ["Ventes", "312"],
          ["Panier moyen", "154 €"],
        ].map(([l, v], i) => (
          <g key={l}>
            <T x={30 + i * 210} y={96} size={8} color={C.taupe} spacing={2} weight={600}>
              {l.toUpperCase()}
            </T>
            <T x={30 + i * 210} y={128} size={26} serif>
              {v}
            </T>
          </g>
        ))}
        <line x1={30} x2={630} y1={150} y2={150} stroke={C.line} />
        {months.map((m, i) => (
          <rect key={i} x={36 + i * 34} y={330 - m * 1.6} width={20} height={m * 1.6} fill={i === 9 ? C.night : C.slate} opacity={i === 9 ? 1 : 0.35} />
        ))}
        <line x1={30} x2={440} y1={330} y2={330} stroke={C.taupe} strokeWidth={0.8} />
        <T x={470} y={180} size={8} color={C.taupe} spacing={2} weight={600}>
          TOP PRODUITS
        </T>
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r}>
            <rect x={470} y={196 + r * 26} width={90 - r * 10} height={3} rx={1.5} fill={C.line} />
            <T x={630} y={201 + r * 26} size={10} anchor="end" serif>
              {[`${92}`, "74", "61", "48", "37"][r]}
            </T>
          </g>
        ))}
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <line x1={30} x2={630} y1={370 + r * 28} y2={370 + r * 28} stroke={C.line} />
            <rect x={30} y={380 + r * 28} width={80} height={3} rx={1.5} fill={C.line} />
            <rect x={200} y={380 + r * 28} width={120} height={3} rx={1.5} fill={C.line} />
            <rect x={560} y={380 + r * 28} width={70} height={3} rx={1.5} fill={C.line} />
          </g>
        ))}
      </Sheet>
    </>
  );
}

function Planner() {
  const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  return (
    <>
      <rect width="800" height="600" fill={C.beige} />
      <Sheet x={90} y={60} w={620} h={480}>
        <T x={36} y={62} size={30} serif>
          Ma semaine
        </T>
        <T x={584} y={62} size={9} color={C.taupe} anchor="end" spacing={2} weight={600}>
          AGENDA PERSONNEL
        </T>
        <line x1={36} x2={584} y1={82} y2={82} stroke={C.line} />
        {days.map((d, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 36 + col * 140;
          const y = 104 + row * 180;
          return (
            <g key={d}>
              <T x={x} y={y + 12} size={9} color={C.slate} spacing={2} weight={600}>
                {d.toUpperCase()}
              </T>
              {[0, 1, 2, 3, 4].map((l) => (
                <line key={l} x1={x} x2={x + 120} y1={y + 36 + l * 24} y2={y + 36 + l * 24} stroke={C.line} />
              ))}
            </g>
          );
        })}
        <g>
          <T x={36 + 3 * 140} y={104 + 180 + 12} size={9} color={C.slate} spacing={2} weight={600}>
            HABITUDES
          </T>
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4, 5, 6].map((c) => (
              <circle
                key={`${r}-${c}`}
                cx={36 + 3 * 140 + 8 + c * 17}
                cy={104 + 180 + 36 + r * 24}
                r={5}
                fill={(r + c) % 3 === 0 ? C.night : "none"}
                stroke={C.taupe}
                strokeWidth={0.8}
              />
            )),
          )}
        </g>
      </Sheet>
    </>
  );
}

function StarterBundle() {
  return (
    <>
      <rect width="800" height="600" fill={C.beigeSoft} />
      <Sheet x={120} y={80} w={280} h={396} rotate={-5} fill={C.night}>
        <T x={28} y={56} size={9} color={C.beige} spacing={3} weight={600}>
          LANCEMENT D&apos;ACTIVITÉ
        </T>
        <T x={28} y={290} size={38} serif color={C.ivory}>
          Business
        </T>
        <T x={28} y={332} size={38} serif color={C.ivory}>
          Plan
        </T>
      </Sheet>
      <Sheet x={330} y={150} w={380} h={300} rotate={3}>
        <rect width="380" height="40" fill={C.beige} />
        <T x={20} y={25} size={9} color={C.night} spacing={3} weight={600}>
          SUIVI DES VENTES
        </T>
        {[48, 62, 56, 74, 80, 92, 86].map((m, i) => (
          <rect key={i} x={28 + i * 30} y={220 - m * 1.4} width={18} height={m * 1.4} fill={C.slate} opacity={i === 5 ? 1 : 0.4} />
        ))}
        <line x1={20} x2={240} y1={220} y2={220} stroke={C.taupe} strokeWidth={0.8} />
        <Lines x={260} y={80} widths={[96, 80, 90, 70, 86]} gap={20} />
        <T x={20} y={260} size={20} serif>
          + 18 % ce trimestre
        </T>
      </Sheet>
    </>
  );
}

function Brochure() {
  return (
    <>
      <rect width="800" height="600" fill={C.beige} />
      <Sheet x={100} y={90} w={300} h={424} fill={C.night}>
        <T x={30} y={56} size={9} color={C.beige} spacing={3} weight={600}>
          CABINET ARDOISE
        </T>
        <T x={30} y={250} size={36} serif color={C.ivory}>
          Conseil
        </T>
        <T x={30} y={292} size={36} serif color={C.ivory}>
          &amp; stratégie
        </T>
        <line x1={30} x2={90} y1={320} y2={320} stroke={C.taupe} />
        <Lines x={30} y={346} widths={[200, 180]} gap={10} color={C.slate} />
      </Sheet>
      <Sheet x={400} y={90} w={300} h={424}>
        <T x={30} y={56} size={9} color={C.taupe} spacing={3} weight={600}>
          NOTRE MÉTHODE
        </T>
        {["Écouter", "Analyser", "Recommander"].map((s, i) => (
          <g key={s}>
            <T x={30} y={110 + i * 96} size={28} serif color={C.slate}>
              {`0${i + 1}`}
            </T>
            <T x={78} y={108 + i * 96} size={17} serif>
              {s}
            </T>
            <Lines x={78} y={122 + i * 96} widths={[190, 180, 120]} gap={9} />
          </g>
        ))}
        <rect x={30} y={384} width={240} height={1} fill={C.line} />
        <Lines x={30} y={398} widths={[120]} />
      </Sheet>
    </>
  );
}

function Presentation() {
  return (
    <>
      <rect width="800" height="600" fill={C.beigeSoft} />
      <Sheet x={80} y={110} w={640} h={360}>
        <rect width="230" height="360" fill={C.night} />
        <T x={30} y={50} size={9} color={C.beige} spacing={3} weight={600}>
          LANCEMENT
        </T>
        <T x={30} y={250} size={32} serif color={C.ivory}>
          Notre
        </T>
        <T x={30} y={288} size={32} serif color={C.ivory}>
          nouvelle offre
        </T>
        <T x={270} y={60} size={9} color={C.taupe} spacing={3} weight={600}>
          EN CHIFFRES
        </T>
        {[
          ["3", "formules"],
          ["12", "semaines"],
          ["1", "objectif"],
        ].map(([n, l], i) => (
          <g key={l}>
            <T x={270 + i * 120} y={128} size={44} serif color={C.slate}>
              {n}
            </T>
            <T x={270 + i * 120} y={150} size={10} color={C.taupe}>
              {l}
            </T>
          </g>
        ))}
        <line x1={270} x2={610} y1={186} y2={186} stroke={C.line} />
        <T x={270} y={220} size={9} color={C.taupe} spacing={3} weight={600}>
          CALENDRIER
        </T>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <circle cx={280 + i * 104} cy={262} r={6} fill={i < 2 ? C.night : C.white} stroke={C.night} />
            {i < 3 && <line x1={286 + i * 104} x2={378 + i * 104} y1={262} y2={262} stroke={C.line} />}
            <Lines x={270 + i * 104} y={282} widths={[70, 52]} gap={9} />
          </g>
        ))}
      </Sheet>
    </>
  );
}

const scenes: Record<MockupKind, () => ReactNode> = {
  identity: Identity,
  social: Social,
  menu: Menu,
  cv: Cv,
  career: Career,
  budget: Budget,
  "business-plan": BusinessPlan,
  "suivi-des-ventes": SalesTracker,
  planner: Planner,
  "starter-bundle": StarterBundle,
  brochure: Brochure,
  presentation: Presentation,
};

export function Mockup({ kind, alt, className }: { kind: MockupKind; alt: string; className?: string }) {
  const Scene = scenes[kind];
  return (
    <svg
      viewBox="0 0 800 600"
      {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
      className={className}
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Scene />
    </svg>
  );
}
