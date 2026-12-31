import { useRef, useEffect, type MouseEvent } from 'react';

interface NavbarProps {
  navOpen: boolean;
  onNavigate?: () => void;
}

const Navbar = ({ navOpen, onNavigate }: NavbarProps) => {
  const lastActiveLink = useRef<HTMLAnchorElement | null>(null);
  const activeBox = useRef<HTMLDivElement | null>(null);

  const initActiveBox = () => {
    if (!activeBox.current || !lastActiveLink.current) return;
    activeBox.current.style.top = lastActiveLink.current.offsetTop + 'px';
    activeBox.current.style.left = lastActiveLink.current.offsetLeft + 'px';
    activeBox.current.style.width = lastActiveLink.current.offsetWidth + 'px';
    activeBox.current.style.height = lastActiveLink.current.offsetHeight + 'px';
  };

  const setActiveLink = (link: HTMLAnchorElement) => {
    lastActiveLink.current?.classList.remove('active');
    link.classList.add('active');
    lastActiveLink.current = link;
    initActiveBox();
  };

  useEffect(() => {
    let frame = 0;

    const syncWithScroll = () => {
      frame = 0;
      const links = Array.from(
        activeBox.current?.parentElement?.querySelectorAll<HTMLAnchorElement>(
          'a.nav-link',
        ) ?? [],
      ).filter((link) => link.offsetWidth > 0);

      let current = links[0];
      let currentTop = -Infinity;
      links.forEach((link) => {
        const section = document.querySelector(link.getAttribute('href') ?? '');
        if (!section) return;
        const { top } = section.getBoundingClientRect();
        if (top <= window.innerHeight / 2 && top > currentTop) {
          current = link;
          currentTop = top;
        }
      });

      if (current && current !== lastActiveLink.current) setActiveLink(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(syncWithScroll);
    };
    const onResize = () => {
      initActiveBox();
      onScroll();
    };

    initActiveBox();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (frame) cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeCurrentLink = (event: MouseEvent<HTMLAnchorElement>) => {
    setActiveLink(event.currentTarget);
    onNavigate?.();
  };

  const navItems = [
    { label: 'Home', link: '#studio-hero', className: 'nav-link active' },
    { label: 'About', link: '#studio-about', className: 'nav-link' },
    { label: 'Work', link: '#studio-work', className: 'nav-link' },
    { label: 'Reviews', link: '#testimonials', className: 'nav-link' },
    { label: 'Contact', link: '#contact', className: 'nav-link md:hidden' },
  ];

  return (
    <nav className={'navbar ' + (navOpen ? 'active' : '')}>
      {navItems.map(({ label, link, className }, key) => (
        <a
          href={link}
          key={key}
          ref={key === 0 ? lastActiveLink : undefined}
          className={className}
          onClick={activeCurrentLink}
        >
          {label}
        </a>
      ))}
      <div className="active-box" ref={activeBox}></div>
    </nav>
  );
};

export default Navbar;
