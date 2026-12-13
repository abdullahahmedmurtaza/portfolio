const techItems = [
  { id: 1, name: "Tech 1" },
  { id: 2, name: "Tech 2" },
  { id: 3, name: "Tech 3" },
];

function SkillsTechnologies() {
  return (
    <>
      <section id="technologies" className="overflow-hidden py-16">
        <h2 className="text-center text-4xl font-bold sm:text-5xl">
          Skills &amp; Technologies
        </h2>

        <div className="relative mt-12 flex overflow-hidden">
          <div className="flex shrink-0 animate-[marquee_18s_linear_infinite] items-center gap-8 pr-8 hover:[animation-play-state:paused]">
            {techItems.map((item) => (
              <div
                key={item.id}
                className="flex h-36 w-36 shrink-0 items-center justify-center bg-neutral-300 text-base sm:h-44 sm:w-44"
              >
                {item.name}
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="flex shrink-0 animate-[marquee_18s_linear_infinite] items-center gap-8 pr-8 hover:[animation-play-state:paused]"
          >
            {techItems.map((item) => (
              <div
                key={`dup-${item.id}`}
                className="flex h-36 w-36 shrink-0 items-center justify-center bg-neutral-300 text-base sm:h-44 sm:w-44"
              >
                {item.name}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default SkillsTechnologies;