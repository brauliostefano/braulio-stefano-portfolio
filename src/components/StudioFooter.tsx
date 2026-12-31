import ScribbleFill from './ScribbleFill';

const StudioFooter = () => {
  return (
    <footer
      id="studio-footer"
      className="relative w-full bg-brand text-white overflow-hidden pt-16 sm:pt-24 pb-6 px-6 sm:px-10"
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M -60 120 C 180 20, 220 260, 420 220 C 620 180, 520 40, 380 120 C 240 200, 300 420, 560 400 C 820 380, 860 120, 740 40 C 620 -40, 580 160, 860 220 C 1140 280, 1220 60, 1080 160 C 940 260, 1040 500, 1340 420 C 1500 380, 1520 220, 1500 140"
          stroke="rgba(255, 255, 255, 0.12)"
          strokeWidth={16}
          strokeLinecap="round"
        />
        <path
          d="M -40 560 C 200 440, 320 680, 560 600 C 800 520, 760 280, 960 320 C 1160 360, 1060 600, 1280 580 C 1420 568, 1480 480, 1520 420"
          stroke="rgba(255, 255, 255, 0.09)"
          strokeWidth={20}
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-14 lg:mb-16">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-5xl sm:text-6xl leading-[0.95] tracking-tight reveal-up">
              Okay, that&rsquo;s
              <br />
              enough
              <br />
              website
            </h2>

            <a
              href="#contact"
              className="scribble mt-8 inline-flex items-center gap-3 bg-ink text-white font-display font-semibold text-sm rounded-full pl-5 pr-2 py-2"
            >
              <ScribbleFill from="left" color="ink" />
              <span>Let&rsquo;s Talk</span>
              <span className="w-8 h-8 rounded-full bg-brand text-ink flex items-center justify-center font-bold text-sm">
                &#8599;
              </span>
            </a>
          </div>

          <div id="contact" className="lg:col-span-7 scroll-mt-24">
            <div className="w-full lg:w-[80%] ml-auto bg-white text-ink rounded-[2rem] p-6 sm:p-9 shadow-[0_40px_80px_-24px_rgba(17,17,17,0.55)] reveal-up">
              <p className="text-xs font-display uppercase tracking-widest text-zinc-500 mb-5">
                Start a project
              </p>

              <form
                action="https://getform.io/f/byvvpzza"
                method="POST"
                className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                <div>
                  <label
                    htmlFor="footer-name"
                    className="block text-xs font-display uppercase tracking-widest text-zinc-500 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="footer-name"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    className="w-full bg-zinc-100 text-ink placeholder:text-zinc-400 text-sm rounded-xl px-3.5 py-3 outline-none ring-1 ring-inset ring-transparent focus:ring-brand/60 focus:bg-white transition-[box-shadow,background-color]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="footer-email"
                    className="block text-xs font-display uppercase tracking-widest text-zinc-500 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="footer-email"
                    autoComplete="email"
                    required
                    placeholder="you@email.com"
                    className="w-full bg-zinc-100 text-ink placeholder:text-zinc-400 text-sm rounded-xl px-3.5 py-3 outline-none ring-1 ring-inset ring-transparent focus:ring-brand/60 focus:bg-white transition-[box-shadow,background-color]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="footer-message"
                    className="block text-xs font-display uppercase tracking-widest text-zinc-500 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="footer-message"
                    required
                    placeholder="Tell me about your project"
                    className="w-full bg-zinc-100 text-ink placeholder:text-zinc-400 text-sm rounded-xl px-3.5 py-3 outline-none ring-1 ring-inset ring-transparent focus:ring-brand/60 focus:bg-white transition-[box-shadow,background-color] resize-y min-h-32"
                  />
                </div>

                <div className="sm:col-span-2 flex justify-end">
                  <button
                    type="submit"
                    className="scribble inline-flex items-center justify-center gap-3 bg-ink text-white font-display font-semibold text-sm rounded-full pl-5 pr-2 py-2.5"
                  >
                    <ScribbleFill from="left" />
                    <span>Send message</span>
                    <span className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center font-bold text-sm">
                      &#8599;
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 lg:gap-14 mb-14 lg:mb-16">
          <div className="reveal-up">
            <p className="text-xs font-display uppercase tracking-widest text-white/70 mb-4">
              Main Menu
            </p>
            <ul className="space-y-2.5 font-display font-semibold text-lg">
              <li>
                <a
                  href="#studio-work"
                  className="hover:opacity-75 transition-opacity"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#studio-about"
                  className="hover:opacity-75 transition-opacity"
                >
                  About us
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:opacity-75 transition-opacity">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div className="reveal-up">
            <p className="text-xs font-display uppercase tracking-widest text-white/70 mb-4">
              Social
            </p>
            <ul className="space-y-2.5 font-display font-semibold text-lg">
              <li>
                <a
                  href="https://github.com/brauliostefano"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:opacity-75 transition-opacity"
                >
                  GitHub <span className="text-sm opacity-80">&#8599;</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/brauliostefano/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:opacity-75 transition-opacity"
                >
                  LinkedIn <span className="text-sm opacity-80">&#8599;</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 text-sm sm:text-base font-display font-medium text-white/90 reveal-up">
            <p>Available worldwide</p>
            <p>Handmade by this human. Well, digitally</p>
          </div>
        </div>

        <div className="pt-4">
          <div className="studio-footer-mega-logo w-full flex items-baseline justify-between tracking-tighter reveal-up">
            <span>Braulio</span>
            <span>Stefano</span>
          </div>
        </div>
        <p className="text-left ml-5 text-xs font-display font-medium text-white/85 mb-2">
          &copy; Copyright 2027 - Braulio Stefano
        </p>
      </div>
    </footer>
  );
};

export default StudioFooter;
