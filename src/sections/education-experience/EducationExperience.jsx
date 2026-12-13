const timelineItems = [
  {
    id: 1,
    title: "Role / Degree Heading",
    organization: "Organization / University",
    duration: "Month Year - Month Year",
    description:
      "Brief summary of what you built, learned, or accomplished during this period.",
  },
  {
    id: 2,
    title: "Second Role / Milestone",
    organization: "Organization / University",
    duration: "Month Year - Month Year",
    description:
      "Brief summary of responsibilities, coursework, or key outcomes.",
  },
];

function EducationExperience() {
  return (
    <>
      <section id="experience" className="py-16">
        <h2 className="text-center text-4xl font-bold sm:text-5xl">
          Education &amp; Experience
        </h2>

        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* Center Timeline Line */}
          <div className="absolute top-0 bottom-0 left-4 w-px bg-white/20 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12">
            {timelineItems.map((item, index) => {
              const isRight = index % 2 === 1;

              return (
                <div
                  key={item.id}
                  className="relative flex flex-col md:flex-row md:items-center"
                >
                  {/* Checkpoint Marker */}
                  <div className="absolute top-2 left-4 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white/20 bg-white md:top-1/2 md:left-1/2 md:-translate-y-1/2" />

                  {/* Card Container */}
                  <div
                    className={`w-full pl-10 md:w-1/2 md:pl-0 ${
                      isRight ? "md:ml-auto md:pl-10" : "md:pr-10"
                    }`}
                  >
                    <div className="border border-white/20/20 bg-neutral-800 p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-bold">{item.title}</h3>
                          <p className="text-sm">{item.organization}</p>
                        </div>

                        {/* Logo Placeholder */}
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/20/20 bg-neutral-800 text-xs">
                          Logo
                        </div>
                      </div>

                      <p className="mt-2 text-xs font-medium">{item.duration}</p>
                      <p className="mt-3 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default EducationExperience;