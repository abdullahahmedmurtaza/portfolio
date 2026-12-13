function Footer() {
  return (
    <>
      <footer id="connect" className="border-t border-white/15 py-14">
        <h2 className="text-center text-4xl font-bold sm:text-5xl">
          Connect with me
        </h2>

        {/* Two Columns: Left (GitHub, LinkedIn, Gmail) & Right (Twitter, Discord) */}
        <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center justify-between gap-8 sm:flex-row sm:items-start">
          {/* Left Column */}
          <div className="flex flex-col items-center gap-3 text-base sm:items-start">
            <a
              href="https://github.com/your-username"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/your-username"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              LinkedIn
            </a>
            <a
              href="mailto:your-email@gmail.com"
              className="hover:underline"
            >
              Gmail
            </a>
          </div>

          {/* Right Column */}
          <div className="flex flex-col items-center gap-3 text-base sm:items-end">
            <a
              href="https://twitter.com/your-username"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              Twitter
            </a>
            <a
              href="https://discord.com/users/your-id"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              Discord
            </a>
          </div>
        </div>

        {/* Bottom Attribution */}
        <p className="mt-12 text-center text-sm">
          Made with ❤️ by Abdullah Ahmed Murtaza + AI
        </p>
      </footer>
    </>
  );
}

export default Footer;