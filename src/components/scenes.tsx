/** Drawings. Decorative: the words beside them carry the meaning. */

function Flag({ x, y, color, size = 1 }: { x: number; y: number; color: string; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <ellipse cx="0" cy="0" rx="13" ry="4" fill="#17304a" opacity=".18" />
      <path d="M0 0v-62" stroke="#17304a" strokeWidth="5" strokeLinecap="round" />
      <path d="M2-61h40l-10 13 10 13H2Z" fill={color} />
    </g>
  );
}

/** The road from home through the three courses. Flag colours match the course cards. */
export function RoadScene() {
  return (
    <svg viewBox="0 0 640 500" aria-hidden="true" className="h-auto w-full">
      <defs>
        <clipPath id="road-frame">
          <rect width="640" height="500" rx="36" />
        </clipPath>
      </defs>
      <g clipPath="url(#road-frame)">
        <path d="M0 0h640v500H0Z" fill="#cdeafa" />
        <circle cx="500" cy="104" r="44" fill="#ffc93c" />
        <path d="M70 118c0-16 24-20 32-8 8-18 40-14 42 6 20-2 26 22 6 24H78c-20 0-24-20-8-22Z" fill="#fff" />
        <path d="M322 74c0-12 18-15 24-6 6-14 30-10 32 5 15-2 19 16 4 18h-54c-15 0-18-15-6-17Z" fill="#fff" />
        <path d="M0 262 92 168l62 58 84-98 92 104 72-60 92 78 62-46 84 70v140H0Z" fill="#8fb8d6" />
        <path d="m238 128 34 38-18 10-16-10-18 12-14-14Z" fill="#fff" />
        <path d="M0 280c130-58 250-44 360-18 110 24 200 10 280-14v252H0Z" fill="#8ecf8b" />
        <path d="M0 352c150-50 300-26 420 2 90 20 160 10 220-10v156H0Z" fill="#5fb56f" />
        <path
          d="M214 500c30-58 250-52 262-104 10-44-206-36-196-80 6-28 120-22 126-46 3-12-20-16-34-20 26 2 62 8 60 24-4 34-98 28-94 46 6 28 240 14 226 82-12 58-170 50-184 98Z"
          fill="#f6e3b4"
        />
        <path d="M0 438c70-22 130-16 190 6 30 12 40 40 36 56H0Z" fill="#3f9a5b" />
        <Flag x={248} y={420} color="#1d7a4b" size={1.15} />
        <Flag x={520} y={352} color="#2563b8" size={0.9} />
        <Flag x={292} y={288} color="#e2572b" size={0.68} />
        <g transform="translate(34 322)">
          <ellipse cx="88" cy="122" rx="104" ry="11" fill="#17304a" opacity=".2" />
          <path d="M76-2h20v16H76Z" fill="#52667a" />
          <path d="M4 58C12 36 54 14 86 10c32 4 74 26 82 48Z" fill="#fff" />
          <path d="M8 56h156v64H8Z" fill="#fdf8ec" />
          <path d="M8 56h156v13H8Z" fill="#2563b8" />
          <path d="M8 62.5h156" stroke="#ffc93c" strokeWidth="3" strokeDasharray="9 7" />
          <path d="M66 74h40v46H66Z" fill="#e2572b" />
          <path d="M73 81h26v32H73Z" fill="none" stroke="#ffc93c" strokeWidth="3" />
        </g>
        <g transform="translate(112 222) scale(.74)">
          <path d="M22 0h150a22 22 0 0 1 22 22v34a22 22 0 0 1-22 22H62l-30 26 4-26H22A22 22 0 0 1 0 56V22A22 22 0 0 1 22 0Z" fill="#17304a" />
          <circle cx="62" cy="39" r="8" fill="#fff" />
          <circle cx="97" cy="39" r="8" fill="#fff" />
          <circle cx="132" cy="39" r="8" fill="#ffc93c" />
        </g>
      </g>
    </svg>
  );
}

const art: Record<string, { back: string; drawing: React.ReactNode }> = {
  ehlel: {
    back: "#d8f0dd",
    drawing: (
      <>
        <path d="M70 34h128a16 16 0 0 1 16 16v34a16 16 0 0 1-16 16H100l-24 20 3-20h-9a16 16 0 0 1-16-16V50a16 16 0 0 1 16-16Z" fill="#1d7a4b" />
        <path d="M78 58h110M78 76h72" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        <path d="M172 92h112a16 16 0 0 1 16 16v28a16 16 0 0 1-16 16h-7l3 18-22-18h-86a16 16 0 0 1-16-16v-28a16 16 0 0 1 16-16Z" fill="#fff" />
        <circle cx="198" cy="122" r="8" fill="#ffc93c" />
        <circle cx="228" cy="122" r="8" fill="#ffc93c" />
        <circle cx="258" cy="122" r="8" fill="#ffc93c" />
      </>
    ),
  },
  ajil: {
    back: "#d9e8fb",
    drawing: (
      <>
        <rect x="72" y="30" width="216" height="134" rx="14" fill="#fff" />
        <path d="M72 44a14 14 0 0 1 14-14h188a14 14 0 0 1 14 14v18H72Z" fill="#2563b8" />
        <path d="M72 96h216M72 130h216M144 62v102M216 62v102" stroke="#c9d9ec" strokeWidth="4" />
        <path d="M90 79h34M162 79h34M90 113h34M162 113h34M90 147h34M162 147h34" stroke="#8fa9c8" strokeWidth="7" strokeLinecap="round" />
        <path d="M216 62h72v34h-72Z" fill="#ffc93c" />
        <path d="M236 79h32" stroke="#17304a" strokeWidth="7" strokeLinecap="round" />
        <path d="m244 116 50 20-21 8-9 21Z" fill="#17304a" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      </>
    ),
  },
  kontent: {
    back: "#ffe4d3",
    drawing: (
      <>
        <rect x="62" y="46" width="130" height="108" rx="12" fill="#fff" transform="rotate(-7 127 100)" />
        <path d="M76 66h102v56H76Z" fill="#8fb8d6" transform="rotate(-7 127 100)" />
        <rect x="150" y="34" width="150" height="126" rx="14" fill="#fff" />
        <path d="M164 48h122v78H164Z" fill="#ffc93c" />
        <circle cx="256" cy="72" r="12" fill="#fff" />
        <path d="m164 126 36-44 24 28 18-18 44 34Z" fill="#e2572b" />
        <path d="M168 143h64" stroke="#17304a" strokeWidth="7" strokeLinecap="round" />
        <path d="M270 150c-12-8-16-14-10-19 5-4 9 0 10 3 1-3 5-7 10-3 6 5 2 11-10 19Z" fill="#e2572b" />
      </>
    ),
  },
};

export function CourseArt({ course, className }: { course: string; className?: string }) {
  const { back, drawing } = art[course];
  return (
    <svg viewBox="0 0 360 190" aria-hidden="true" className={className} style={{ background: back }}>
      {drawing}
    </svg>
  );
}
