import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import UiIcon from './UiIcon';

type HeaderTheme = 'light' | 'dark';

const PROBE_Y = 40;

const Header = () => {
  const [navOpen, setNavOpen] = useState(false);
  const [theme, setTheme] = useState<HeaderTheme>('light');

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let next: HeaderTheme = 'light';
      document
        .querySelectorAll<HTMLElement>('[data-header-theme]')
        .forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top <= PROBE_Y && r.bottom > PROBE_Y) {
            next = el.dataset.headerTheme === 'dark' ? 'dark' : 'light';
          }
        });
      setTheme(next);
    };
    const onChange = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onChange, { passive: true });
    window.addEventListener('resize', onChange);
    return () => {
      window.removeEventListener('scroll', onChange);
      window.removeEventListener('resize', onChange);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const [headerShown, setHeaderShown] = useState(false);

  useEffect(() => {
    if (!headerShown) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setHeaderShown(false);
    };
    const startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 40) setHeaderShown(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [headerShown]);

  return (
    <>
      <header
        data-theme={theme}
        className={`header-invert ${headerShown ? 'headerShown' : ''} fixed top-0 left-0 w-full h-20 flex items-center z-50`}
      >
        <div className="max-w-screen-2xl w-full mx-auto px-4 flex justify-between items-center md:px-6 md:grid-cols-[1fr,3fr,1fr]">
          <div>
            <a href="/" className="logo" aria-label="Braulio Stefano, home">
              <img
                src="/favicon.svg"
                height={45}
                width={45}
                alt="Braulio Stefano"
              />
            </a>
          </div>

          <div className="headerNavSlot relative">
            <button
              className={`menu-btn md:hidden ${navOpen ? 'is-open' : ''}`}
              onClick={() => setNavOpen((prev) => !prev)}
              aria-label={navOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={navOpen}
            >
              <UiIcon name={navOpen ? 'close' : 'menu'} />
            </button>

            <Navbar
              navOpen={navOpen}
              onNavigate={() => {
                setNavOpen(false);
                setHeaderShown(false);
              }}
            />
          </div>

          <a
            href="#contact"
            className="btn btn-secondary brand-protect max-md:hidden md:justify-self-end"
          >
            <span>Contact Me</span>
          </a>
        </div>
      </header>

      <button
        type="button"
        className={`headerTab ${headerShown ? 'headerTabOpen' : ''}`}
        aria-expanded={headerShown}
        aria-label={headerShown ? 'Hide menu' : 'Show menu'}
        onClick={() => setHeaderShown((prev) => !prev)}
      >
        <svg viewBox="0 0 448 84" width="208" height="35" aria-hidden="true">
          <path
            className="headerTabShape"
            d="M0,0 H448 C430,20 422,34 420,52 C416,72 402,84 382,84 H66 C46,84 30,72 26,52 C24,34 16,18 0,0 Z"
          />
          <path
            className="headerTabLines headerTabLineTop"
            d="M200,28 H248"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            className="headerTabLines headerTabLineMiddle"
            d="M200,42 H248"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            className="headerTabLines headerTabLineBottom"
            d="M200,56 H248"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </>
  );
};

export default Header;
