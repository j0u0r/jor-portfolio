// Emoticon "puzzle pieces" behind every section. On the first section most of them are
// dumped in a pile along the bottom of the screen, with a few already scattered above it;
// each section further down spreads more of the pile out, and on the last section every
// piece is scattered evenly across the whole screen.

const FACES = [":D", ":)", ":-)", ":')", ":3", ":X", ":P", ";)", ":O", "XD", ":^)", "=)", ":-D", "<3", ":]", "c:", ":>", "^_^", "o_o", ";-)"];
const PILE = 48; // pieces dumped in the pile on the first section
const LOOSE = 16; // pieces already scattered above the pile on the first section
const COLS = 8; // the even grid they all end up in on the last section
const ROWS = 8;

// Seeded random numbers so the pieces land in the same places on every visit
function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Which grid cell each piece ends up in, shuffled so pile pieces and loose pieces mix
const cellRand = rng(7);
const CELLS = Array.from({ length: COLS * ROWS }, (_, i) => i);
for (let i = CELLS.length - 1; i > 0; i--) {
  const j = Math.floor(cellRand() * (i + 1));
  [CELLS[i], CELLS[j]] = [CELLS[j], CELLS[i]];
}

const rand = rng(20261230);
const PIECES = Array.from({ length: PILE + LOOSE }, (_, i) => {
  const cell = CELLS[i];
  const col = cell % COLS;
  const row = Math.floor(cell / COLS);
  let start;
  if (i < PILE) {
    // Pile: bunched toward the middle of the bottom edge, thinning out upward and sideways
    const spreadX = (rand() + rand() + rand()) / 3; // leans to the middle
    const heapUp = Math.pow(rand(), 2.2); // most pieces right at the bottom
    start = { x: 4 + spreadX * 92, y: 97 - heapUp * 26 };
  } else {
    // Loose: spread over the screen above the pile, one per cell of a 4 x 4 grid
    const k = i - PILE;
    start = { x: 5 + ((k % 4) + 0.15 + rand() * 0.7) * 22.5, y: 6 + (Math.floor(k / 4) + 0.15 + rand() * 0.7) * 15.5 };
  }
  return {
    face: FACES[Math.floor(rand() * FACES.length)],
    size: 1.3 + rand() * 1.5, // rem
    heap: { ...start, rot: rand() * 360 },
    // Spread: one piece per cell of an even grid, nudged around inside its cell
    spread: { x: ((col + 0.15 + rand() * 0.7) / COLS) * 100, y: ((row + 0.15 + rand() * 0.7) / ROWS) * 100, rot: rand() * 360 },
    // How far through the sections this piece starts leaving the pile (0 = right away, 0.6 = past halfway)
    leaves: rand() * 0.6,
    lag: rand() * 0.35, // seconds, so pieces don't all start moving at the same instant
  };
});

const lerp = (a, b, t) => a + (b - a) * t;

/** progress: 0 on the first section, 1 on the last. */
export default function PuzzleBackdrop({ progress }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {PIECES.map((p, i) => {
        const raw = Math.min(1, Math.max(0, (progress - p.leaves) / (1 - p.leaves)));
        const t = 1 - (1 - raw) ** 2; // pieces that leave travel most of the way early, then settle
        return (
          <span
            key={i}
            className="absolute select-none whitespace-nowrap font-display font-extrabold leading-none text-accent opacity-10 transition-[left,top,rotate] duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              left: `${lerp(p.heap.x, p.spread.x, t)}%`,
              top: `${lerp(p.heap.y, p.spread.y, t)}%`,
              rotate: `${lerp(p.heap.rot, p.spread.rot, t)}deg`,
              fontSize: `${p.size}rem`,
              translate: "-50% -50%",
              transitionDelay: `${p.lag}s`,
            }}
          >
            {p.face}
          </span>
        );
      })}
    </div>
  );
}
