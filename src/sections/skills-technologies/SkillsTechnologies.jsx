const topRowItems = [
  { id: 1, name: "Tech 1" },
  { id: 2, name: "Tech 2" },
  { id: 3, name: "Tech 3" },
];

const bottomRowItems = [
  { id: 4, name: "Tech 4" },
  { id: 5, name: "Tech 5" },
  { id: 6, name: "Tech 6" },
];

function MarqueeRow({ items, reverse = false }) {
  const animClass = reverse
    ? "animate-[marquee-reverse_18s_linear_infinite]"
    : "animate-[marquee_18s_linear_infinite]";

  return (
    <div className="relative flex overflow-hidden">
      <div
        className={`flex shrink-0 items-center gap-8 pr-8 hover:[animation-play-state:paused] ${animClass}`}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="flex h-36 w-36 shrink-0 items-center justify-center bg-neutral-800 text-base sm:h-44 sm:w-44"
          >
            {item.name}
          </div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className={`flex shrink-0 items-center gap-8 pr-8 hover:[animation-play-state:paused] ${animClass}`}
      >
        {items.map((item) => (
          <div
            key={`dup-${item.id}`}
            className="flex h-36 w-36 shrink-0 items-center justify-center bg-neutral-800 text-base sm:h-44 sm:w-44"
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillsTechnologies() {
  return (
    <>
      <section id="technologies" className="overflow-hidden py-26">
        <h2 className="text-center text-4xl font-bold sm:text-5xl">
          Skills &amp; Technologies
        </h2>

        <div className="mt-12 flex flex-col gap-8">
          {/* Row 1: Right to Left */}
          <MarqueeRow items={topRowItems} />

          {/* Row 2: Left to Right */}
          <MarqueeRow items={bottomRowItems} reverse />
        </div>
      </section>
    </>
  );
}

export default SkillsTechnologies;
