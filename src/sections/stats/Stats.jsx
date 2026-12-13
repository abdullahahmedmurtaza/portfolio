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
  0: "bg-neutral-800",
  1: "bg-emerald-900",
  2: "bg-emerald-600",
  3: "bg-emerald-400",
};

const achievements = [
  "Achievement or milestone item one goes here.",
  "Achievement or milestone item two goes here.",
  "Achievement or milestone item three goes here.",
];

function Stats() {
  return (
    <>
      <section id="stats" className="px-16 py-16 text-white">
        <h2 className="text-center text-4xl font-bold sm:text-5xl">Stats</h2>

        {/* Top Row: Left LeetCode, Right GitHub */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left: LeetCode Placeholder */}
          <div className="flex flex-col justify-between border border-white/15 bg-neutral-900/75 p-6">
            <div>
              <h3 className="text-lg font-bold">LeetCode</h3>
              <p className="mt-1 text-xs text-white/70">
                Contributions &amp; problem breakdown placeholder
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              {/* Green Contributions Graph Placeholder */}
              <div className="flex h-32 flex-1 items-center justify-center bg-neutral-800 text-xs text-white/75">
                Contributions Graph
              </div>

              {/* Pie Chart Placeholder */}
              <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-xs text-white/75">
                Pie Chart
              </div>
            </div>
          </div>

          {/* Right: GitHub Stats */}
          <div className="flex flex-col justify-between border border-white/15 bg-neutral-900/75 p-6">
            <div>
              <h3 className="text-lg font-bold">GitHub</h3>
              <p className="mt-1 text-xs text-white/70">
                2026 on GitHub &bull; Through Dec 13
              </p>
            </div>

            {/* Contribution Grid */}
            <div className="mx-auto mt-5 overflow-x-auto">
              <div className="flex w-fit gap-1">
                {githubWeeks.map((days, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {days.map((level, dIdx) => (
                      <span
                        key={dIdx}
                        className={`h-2.5 w-2.5 rounded-xs ${levelClass[level]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Summary & Legend */}
            <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-4">
              <div>
                <p className="text-3xl font-bold leading-none">228</p>
                <p className="mt-1.5 text-xs text-white/85">
                  contributions, <span className="font-semibold text-white">18x</span> as
                  many as the same stretch of 2025 (13)
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-white/70">
                <span>Less</span>
                <span className="h-2.5 w-2.5 rounded-xs bg-neutral-800" />
                <span className="h-2.5 w-2.5 rounded-xs bg-emerald-900" />
                <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" />
                <span className="h-2.5 w-2.5 rounded-xs bg-emerald-400" />
                <span>More</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Achievements Container */}
        <div className="mt-6 border border-white/15 bg-neutral-900/75 p-6 sm:p-8">
          <h3 className="text-xl font-bold">Achievements</h3>
          <ul className="mt-4 list-inside list-disc space-y-2.5 text-sm leading-relaxed text-white/85">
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