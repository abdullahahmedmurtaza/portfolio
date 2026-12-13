import signatureImg from '../../assets/signature.png'
function Header() {
  return (
    <>
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <a href="#hero" aria-label="Abdullah Ahmed Murtaza">
          <img
            src={signatureImg}
            alt="Abdullah Ahmed Murtaza signature"
            className="h-13 w-auto object-contain sm:h-18 invert"
          />
        </a>

        <div className="flex flex-wrap items-center gap-6">
          <a href="#about">About Me</a>
          <a href="#technologies">Technologies</a>
          <a href="#projects">Projects</a>
          <span>My Bot (coming soon)</span>
          <a href="/resume.pdf" download>
            Download Resume
          </a>
          <a href="#connect">Connect</a>
        </div>
      </nav>
    </>
  );
}

export default Header;
