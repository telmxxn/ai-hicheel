/** The object standing in each course panel. Decorative: the words above carry the meaning. */

export function ChatObject() {
  return (
    <div aria-hidden="true" className="w-full max-w-sm space-y-3 text-[0.9375rem]">
      <p className="object-shadow ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-snow px-4 py-3 text-charcoal">
        Инфляц гэж юу вэ? 10 настай хүүхдэд ойлгомжтой тайлбарла.
      </p>
      <p className="object-shadow w-fit max-w-[92%] rounded-2xl rounded-bl-sm bg-charcoal px-4 py-3 text-snow">
        Өнгөрсөн жил 1,000₮-өөр хоёр чихэр авдаг байсан бол одоо нэгийг л авна. Чихэр өөрчлөгдөөгүй,
        мөнгөний худалдан авах чадвар буурчээ.
      </p>
    </div>
  );
}

const rows = [
  ["1-р сар", "4,200,000"],
  ["2-р сар", "3,850,000"],
  ["3-р сар", "5,100,000"],
];

export function SheetObject() {
  return (
    <div aria-hidden="true" className="object-shadow w-full max-w-sm overflow-hidden rounded-xl bg-snow text-sm text-charcoal">
      <p className="border-b border-charcoal/15 bg-[#eef3ee] px-4 py-3 font-medium">=SUM(B1:B3)</p>
      <table className="w-full tabular-nums">
        <tbody>
          {rows.map(([month, amount]) => (
            <tr key={month} className="border-b border-charcoal/10">
              <td className="px-4 py-2.5">{month}</td>
              <td className="border-l border-charcoal/10 px-4 py-2.5 text-right">{amount}</td>
            </tr>
          ))}
          <tr className="bg-[#d9ecd9] font-semibold">
            <td className="px-4 py-2.5">Нийт</td>
            <td className="border-l border-charcoal/10 px-4 py-2.5 text-right">13,150,000</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

const scenes = [
  { sky: "#f3b27a", sun: "#fff0c9", far: "#b5654a", near: "#6d3434" },
  { sky: "#9fc6df", sun: "#ffffff", far: "#5f8a86", near: "#2f5a4c" },
  { sky: "#1d2750", sun: "#f4e9c8", far: "#31417a", near: "#111836" },
];

/** One landscape, three moods: what changing a few words of an image prompt does. */
export function PostersObject() {
  return (
    <div aria-hidden="true" className="flex w-full max-w-4xl items-end justify-center gap-3 sm:gap-6">
      {scenes.map(({ sky, sun, far, near }, index) => (
        <svg
          key={sky}
          viewBox="0 0 240 320"
          className={`object-shadow min-w-0 flex-1 rounded-lg ${index === 1 ? "" : "max-w-[30%]"}`}
        >
          <rect width="240" height="320" fill={sky} />
          <circle cx={index === 2 ? 176 : 84} cy="92" r="26" fill={sun} />
          <path d="M0 208 52 142l38 42 52-76 46 62 52-44v194H0Z" fill={far} />
          <path d="M0 240c60-30 150-26 240 4v76H0Z" fill={near} />
          <path d="M92 262v-22c0-4 12-18 34-24h8c22 6 34 20 34 24v22Z" fill="#fbf7ee" />
          <path d="M92 240c0-4 12-18 34-24h8c22 6 34 20 34 24Z" fill="#e6dfd0" />
          <path d="M122 262v-18h16v18Z" fill="#c8502e" />
          <path d="M126 210h8v8h-8Z" fill="#8a6a4a" />
        </svg>
      ))}
    </div>
  );
}
