const githubWeeks = Array.from({ length: 28 }, (_, weekIdx) =>
  Array.from({ length: 7 }, (_, dayIdx) => {
    const seed = (weekIdx * 7 + dayIdx) % 11;
    if (weekIdx >= 14 && (seed === 1 || seed === 4)) return 3;
    if (weekIdx >= 13 && seed === 2) return 2;
    if (seed === 0 || seed === 6) return 1;
    return 0;
  })
);

const levelClass = {
  0: "bg-neutral-200",
  1: "bg-emerald-200",
  2: "bg-emerald-400",
  3: "bg-emerald-600",
};

const achievements = [
  "Achievement or milestone item one goes here.",
  "Achievement or milestone item two goes here.",
  "Achievement or milestone item three goes here.",
];

function Stats() {
  return (
    <>
      <section id="stats" className="py-16">
        <h2 className="text-center text-4xl font-bold sm:text-5xl">Stats</h2>

        {/* Top Row: Left LeetCode, Right GitHub */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left: LeetCode Placeholder */}
          <div className="flex flex-col justify-between border border-black/20 bg-white p-6">
            <div>
              <h3 className="text-lg font-bold">LeetCode</h3>
              <p className="mt-1 text-xs text-black/70">
                Contributions &amp; problem breakdown placeholder
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              {/* Green Contributions Graph Placeholder */}
              <div className="flex h-32 flex-1 items-center justify-center bg-neutral-300 text-xs">
                Contributions Graph
              </div>

              {/* Pie Chart Placeholder */}
              <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-neutral-300 text-xs">
                Pie Chart
              </div>
            </div>
          </div>

          {/* Right: GitHub Stats */}
          <div className="flex flex-col justify-between border border-black/20 bg-white p-6">
            <div>
              <h3 className="text-lg font-bold">GitHub</h3>
              <p className="mt-1 text-xs text-black/70">
                2026 on GitHub &bull; Through Dec 13
              </p>
            </div>

            {/* Contribution Grid */}
            <div className="mt-5 overflow-x-auto">
              <div className="flex w-fit gap-1">
                {githubWeeks.map((days, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {days.map((level, dIdx) => (
                      <span
                        key={dIdx}
                        className={`h-2.5 w-2.5 rounded-[2px] ${levelClass[level]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Summary & Legend */}
            <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-black/15 pt-4">
              <div>
                <p className="text-3xl font-bold leading-none">228</p>
                <p className="mt-1.5 text-xs">
                  contributions, <span className="font-semibold">18x</span> as
                  many as the same stretch of 2025 (13)
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-black/70">
                <span>Less</span>
                <span className="h-2.5 w-2.5 rounded-[2px] bg-neutral-200" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-200" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-400" />
                <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-600" />
                <span>More</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Achievements Container */}
        <div className="mt-6 border border-black/20 bg-white p-6 sm:p-8">
          <h3 className="text-xl font-bold">Achievements</h3>
          <ul className="mt-4 list-inside list-disc space-y-2.5 text-sm leading-relaxed">
            {achievements.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default Stats;