import { cn } from "@/lib/utils";

// Colors and marks match the printed Build Your Case covers.
const TEAL = "#15868A";
const NAVY = "#132647";
const GOLD = "#DCA834";
const SERIF = "Georgia, 'Times New Roman', serif";

const LEVELS = {
  1: { block: TEAL, label: GOLD },
  2: { block: "#BF5B1D", label: "#FFF6E6" },
};

/** Two outline speech bubbles with a gold star between them. Scales to any size. */
export const BubblesMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 150 60" className={cn("h-auto", className)} aria-hidden="true" focusable="false">
    <g fill="none" strokeWidth="5" strokeLinejoin="round">
      <path d="M8 4h42q5 0 5 5v28q0 5-5 5h-7v13L31 42H8q-5 0-5-5V9q0-5 5-5z" stroke={NAVY} />
      <path d="M100 4h42q5 0 5 5v28q0 5-5 5h-7v13l-12-13h-23q-5 0-5-5V9q0-5 5-5z" stroke={TEAL} />
    </g>
    <path d="M75 10q2.500 11 13 13-10.500 2-13 13-2.500-11-13-13 10.500-2 13-13z" fill={GOLD} />
  </svg>
);

/** The main "Build Your Case" logo: bubbles, wordmark, swoosh and tagline, stacked. */
export const BuildACaseLogo = ({ className }: { className?: string }) => (
  <div className={cn("inline-flex flex-col items-center text-center", className)}>
    <BubblesMark className="w-28 sm:w-36 mb-3" />
    <h1 className="font-bold leading-none text-4xl sm:text-6xl md:text-7xl" style={{ color: NAVY, fontFamily: SERIF }}>
      Build Your Case
      <span className="sr-only"> — Debate and Argument Writing for Grades 5–9</span>
    </h1>
    <span className="mt-4 h-1.5 w-full max-w-[90%]" style={{ background: GOLD }} aria-hidden="true" />
    <span className="mt-3 font-bold text-primary text-base sm:text-lg md:text-xl leading-snug">
      Build it. Prove it. Defend it.
      <br />
      Built for clash.
    </span>
  </div>
);

/** Series card header, laid out like the middle band of the book covers. */
export const SeriesLogo = ({
  level,
  grades,
  title,
  subtitle,
  className,
}: {
  level: 1 | 2;
  grades: string;
  title: string;
  subtitle: string;
  className?: string;
}) => (
  <div
    className={cn("flex overflow-hidden rounded-xl text-white text-center", className)}
    style={{ background: NAVY, borderTop: `5px solid ${GOLD}`, borderBottom: `5px solid ${GOLD}` }}
  >
    <div className="flex w-24 sm:w-28 shrink-0 flex-col">
      <div className="flex flex-1 flex-col items-center justify-center py-3" style={{ background: LEVELS[level].block }}>
        <span className="text-sm font-bold uppercase">Level</span>
        <span className="text-7xl font-bold leading-none" style={{ fontFamily: SERIF }}>{level}</span>
      </div>
      <span className="py-2 text-xs font-bold uppercase" style={{ background: LEVELS[level].label, color: NAVY }}>
        {grades}
      </span>
    </div>
    <div className="flex flex-1 flex-col items-center justify-center px-3 py-4">
      <span className="text-sm font-bold" style={{ color: GOLD }}>{subtitle}</span>
      <h3 className="mt-2 text-2xl font-bold leading-tight" style={{ fontFamily: SERIF }}>{title}</h3>
      <span className="mt-2 text-xs font-bold">Persuasive Writing &amp; Debate</span>
    </div>
  </div>
);
