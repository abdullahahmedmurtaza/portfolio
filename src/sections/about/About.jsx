function About() {
  return (
    <>
      <section id="about" className="py-16 px-18">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          {/* Left Column */}
          <div className="w-full md:w-3/5 ml-15">
            <h2 className="text-4xl font-bold sm:text-5xl">About Me</h2>

            <p className="mt-6 text-lg leading-relaxed">
              {/* 3-4 lines thora relatively chota text */}
              Add your primary 3-4 line intro here. Focus on who you are as a
              developer, what you enjoy building, and how you approach clean
              software architecture.
            </p>

            <p className="mt-5 text-base leading-relaxed">
              {/* 3-4 lines us se bhi chota */}
              Add your secondary 3-4 line text here. Mention your academic
              background, core coursework, or hands-on experience with modern
              web and system tools.
            </p>

            <p className="mt-5 text-base leading-relaxed">
              {/* 1-2 lines same upar wale ke size ki */}
              Add 1-2 closing lines here at the same size as the paragraph
              above.
            </p>
          </div>

          {/* Right Column: Placeholder for Photo */}
          <div className="flex w-full justify-center md:w-2/5 md:justify-center">
            <div className="h-72 w-72 rounded-3xl bg-neutral-300 sm:h-80 sm:w-80" />
          </div>
        </div>

        {/* Bottom Quote */}
        <blockquote className="mt-16 text-center italic">
          &ldquo;Talk is cheap. Show me the code.&rdquo; &mdash; Linus Torvalds
        </blockquote>
      </section>
    </>
  );
}

export default About;