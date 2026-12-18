import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'About Us', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

const OFFICIAL_LOGO_SRC = '/assets/aistudio/Screenshot_2026-12-18_183614_a013e162.png';

export function BrandLogo({ className = 'h-12 w-auto' }: { className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span className="font-display text-xl font-bold tracking-tight text-white">
        Mr Texas <span className="italic text-[#FFB800]">Grill</span>
      </span>
    );
  }

  return (
    <img
      src={OFFICIAL_LOGO_SRC}
      alt="Mr Texas Grill"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${className} shrink-0 object-contain mix-blend-lighten`}
    />
  );
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#D71920]/40 bg-[#090909]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official Mr Texas Grill Logo */}
        <a
          href="#home"
          className="group flex shrink-0 items-center whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909]"
          aria-label="Mr Texas Grill Home"
        >
          <BrandLogo className="h-12 w-auto sm:h-13" />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[#BDBDBD] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#FFB800] after:transition-all after:duration-150 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Highlighted Golden Order Now CTA */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#FFB800] px-4 text-sm font-bold text-[#090909] shadow-[0_0_20px_rgba(255,184,0,0.18)] transition-colors duration-150 hover:bg-[#FFC933] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Order Now</span>
            {cartCount > 0 && (
              <span className="ml-0.5 rounded bg-[#090909]/15 px-1.5 py-0.5 font-mono text-xs font-extrabold tabular-nums text-[#090909]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] md:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-b border-white/10 bg-[#17110D] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-11 items-center rounded-md px-3 text-sm font-medium text-white transition-colors hover:bg-white/5 hover:text-[#FFB800]"
            >
              Home
            </a>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-11 items-center rounded-md px-3 text-sm font-medium text-[#E5E5E5] transition-colors hover:bg-white/5 hover:text-[#FFB800]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
