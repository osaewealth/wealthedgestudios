import { useEffect } from 'react';

export interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Ventures', href: '#ventures' },
];

interface NavbarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onSelectSection: (section: string) => void;
}

export function Navbar({
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onSelectSection,
}: NavbarProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        onCloseMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, onCloseMenu]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    href: string
  ) => {
    onSelectSection(label);
    onCloseMenu();
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        event.preventDefault();
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {/* Floating Capsule Header inspired by BridgeFlow Reference */}
      <header className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-fit pointer-events-auto">
        <div className="rounded-full border border-white/20 bg-black/75 backdrop-blur-2xl px-2.5 sm:px-3.5 py-1.5 sm:py-2 flex items-center justify-between sm:justify-start gap-3 sm:gap-7 shadow-[0_12px_40px_rgba(0,0,0,0.7)]">
          {/* Main WES Logo Badge */}
          <a
            href="#top"
            onClick={(event) => handleLinkClick(event, 'Home', '#top')}
            className="flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-white shrink-0"
            aria-label="Wealth Edge Studios Home"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden bg-white/10 p-1 border border-white/25 flex items-center justify-center group-hover:scale-105 transition-transform">
              <img
                src="/wes.png"
                alt="Wealth Edge Studios Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-heading text-xs sm:text-sm font-semibold text-white tracking-tight hidden lg:inline-block">
              Wealth Edge Studios
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-5 lg:gap-7 text-xs sm:text-sm font-normal text-neutral-300"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(event) => handleLinkClick(event, item.label, item.href)}
                className="hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Solid White Pill CTA Button (matching reference 'Free trial' button) */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={(event) => handleLinkClick(event, 'Contact', '#contact')}
              className="bg-white text-black font-semibold text-xs sm:text-sm px-4 sm:px-5 py-1.5 sm:py-2 rounded-full hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              Get in touch
            </a>

            {/* Mobile Menu Hamburger */}
            <button
              type="button"
              onClick={onToggleMenu}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              className="md:hidden flex flex-col items-center justify-center gap-[4px] w-8 h-8 rounded-full bg-white/10 border border-white/15 cursor-pointer text-white"
            >
              <span
                className={`block w-3.5 h-[1.5px] bg-white transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-[5.5px]' : ''
                }`}
              />
              <span
                className={`block w-3.5 h-[1.5px] bg-white transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block w-3.5 h-[1.5px] bg-white transition-all duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-[5.5px]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-down Overlay */}
      <div
        id="mobile-nav-overlay"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col justify-center items-center px-8 gap-8 md:hidden transition-all duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="w-14 h-14 rounded-full overflow-hidden bg-white/10 p-2 border border-white/25 mb-4">
          <img src="/wes.png" alt="WES Logo" className="w-full h-full object-contain" />
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex flex-col items-center gap-7 text-center"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(event) => handleLinkClick(event, item.label, item.href)}
              className="text-2xl font-medium text-white hover:text-emerald-400 transition-colors leading-tight focus-visible:outline-2 focus-visible:outline-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            tabIndex={menuOpen ? 0 : -1}
            onClick={(event) => handleLinkClick(event, 'Contact', '#contact')}
            className="mt-4 bg-white text-black font-semibold text-base px-8 py-3 rounded-full hover:bg-neutral-200 transition-colors"
          >
            Get in touch
          </a>
        </nav>
      </div>
    </>
  );
}
