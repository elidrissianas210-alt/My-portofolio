import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { navLinks } from '../data/portfolio.js';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    const section = document.querySelector(href);

    if (section) {
      const navbarOffset = 88;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const targetPosition = Math.max(sectionTop - navbarOffset, 0);
      const startPosition = window.scrollY;
      const distance = targetPosition - startPosition;
      const duration = 850;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (prefersReducedMotion) {
        window.scrollTo(0, targetPosition);
      } else {
        let startTime = null;

        const easeInOutCubic = (time) =>
          time < 0.5 ? 4 * time * time * time : 1 - Math.pow(-2 * time + 2, 3) / 2;

        const animateScroll = (currentTime) => {
          if (!startTime) startTime = currentTime;

          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easedProgress = easeInOutCubic(progress);

          window.scrollTo(0, startPosition + distance * easedProgress);

          if (elapsed < duration) {
            window.requestAnimationFrame(animateScroll);
          }
        };

        window.requestAnimationFrame(animateScroll);
      }

      window.history.replaceState(null, '', href);
      setIsOpen(false);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#131313]/80 backdrop-blur-xl">
      <nav className="container-wide flex items-center justify-between px-[5vw] py-5">
        <a
          href="#home"
          className="flex items-center gap-3 text-[#e2e2e2]"
          aria-label="Anas Elidrissi home"
          onClick={(event) => handleNavClick(event, '#home')}
        >
          <svg
            className="h-11 w-11 shrink-0"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="1.25" y="1.25" width="45.5" height="45.5" rx="13.75" fill="#0B0F14" />
            <rect
              x="1.25"
              y="1.25"
              width="45.5"
              height="45.5"
              rx="13.75"
              stroke="url(#ae-border)"
              strokeWidth="1.5"
            />
            <path
              d="M9.5 33.5L18.45 12.75H23.1L14.15 33.5H9.5Z"
              fill="#F5F7FB"
            />
            <path
              d="M26.9 33.5L18.95 12.75H23.6L31.55 33.5H26.9Z"
              fill="#F5F7FB"
            />
            <path
              d="M15.1 25.95H26.55L28.1 29.9H13.55L15.1 25.95Z"
              fill="#00D9FA"
            />
            <path d="M30.8 12.75H38.4V16.75H30.8V12.75Z" fill="#F5F7FB" />
            <path d="M30.8 21.75H37.5V25.75H30.8V21.75Z" fill="#F5F7FB" />
            <path d="M30.8 29.5H38.4V33.5H30.8V29.5Z" fill="#F5F7FB" />
            <path d="M27.8 12.75H31.95V33.5H27.8V12.75Z" fill="#F5F7FB" />
            <defs>
              <linearGradient
                id="ae-border"
                x1="7"
                y1="5"
                x2="42"
                y2="43"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#FFFFFF" stopOpacity="0.22" />
                <stop offset="0.48" stopColor="#00D9FA" stopOpacity="0.45" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.08" />
              </linearGradient>
            </defs>
          </svg>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="sharp-link font-mono-label text-xs uppercase tracking-[0.16em] text-[#bac9cd]/55 transition hover:text-[#e2e2e2]"
              onClick={(event) => handleNavClick(event, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="hidden md:block">
          <a
            href="#contact"
            className="border border-[#00d9fa] px-6 py-2 font-mono-label text-xs uppercase tracking-[0.16em] text-[#00d9fa] transition hover:bg-[#00deff] hover:text-[#00363f]"
            onClick={(event) => handleNavClick(event, '#contact')}
          >
            Hire Me
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-white/10 text-[#e2e2e2] md:hidden"
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>

      {isOpen ? (
        <motion.div
          className="border-t border-white/10 bg-[#0e0e0e] px-5 py-4 shadow-2xl md:hidden"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono-label px-1 py-3 text-xs uppercase tracking-[0.18em] text-[#bac9cd] hover:text-[#00d9fa]"
                onClick={(event) => handleNavClick(event, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}

export default Navbar;
