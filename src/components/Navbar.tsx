
import React, { useState, useEffect } from 'react';
import { MenuIcon, XIcon, MoonIcon, SunIcon, CodeIcon } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolio';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
      scrolled ?
      'bg-white/90 dark:bg-secondary/90 backdrop-blur border-b border-slate-200 dark:border-slate-800' :
      'bg-transparent'}`
      }>
      
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
        aria-label="Primary">
        
        <a
          href="#hero"
          className="flex items-center gap-2 rounded-md text-lg font-extrabold text-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-white">
          
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
            <CodeIcon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>Saravani K.</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) =>
          <a
            key={link.href}
            href={link.href}
            className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-slate-300 dark:hover:text-accent">
            
              {link.label}
            </a>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            
            {theme === 'dark' ?
            <SunIcon className="h-5 w-5" aria-hidden="true" /> :

            <MoonIcon className="h-5 w-5" aria-hidden="true" />
            }
          </button>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            
            {theme === 'dark' ?
            <SunIcon className="h-5 w-5" aria-hidden="true" /> :

            <MoonIcon className="h-5 w-5" aria-hidden="true" />
            }
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu">
            
            {open ?
            <XIcon className="h-5 w-5" aria-hidden="true" /> :

            <MenuIcon className="h-5 w-5" aria-hidden="true" />
            }
          </button>
        </div>
      </nav>

      {open &&
      <div
        id="mobile-menu"
        className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 md:hidden dark:border-slate-800 dark:bg-secondary">
        
          {NAV_LINKS.map((link) =>
        <a
          key={link.href}
          href={link.href}
          onClick={handleNavClick}
          className="block rounded-md px-3 py-2 text-base font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-accent">
          
              {link.label}
            </a>
        )}
        </div>
      }
    </header>);

}