import { useEffect, useState } from 'react';
import { Bars3Icon, XMarkIcon, PhoneIcon } from '@heroicons/react/24/outline';

const links = [
  { href: '#hero', label: 'Início' },
  { href: '#services', label: 'Serviços' },
  { href: '#how-it-works', label: 'Como Funciona' },
  { href: '#about', label: 'Sobre Mim' },
  { href: '#cta', label: 'Contato' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-border/50 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col items-center space-x-3">
          <span className="font-bold text-xl text-text">Gabriel Vidal</span>
          <span className="hidden sm:inline text-sm text-text-light">Advogado de Trânsito</span>
        </div>

        {/* Menu central em cápsula */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-neutral-900/80 backdrop-blur-md px-2 py-1.5 shadow-lg">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActive(link.href)}
              className={`rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                active === link.href
                  ? 'bg-white/15 text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Botão de menu mobile */}
          <button
            className="md:hidden p-2 rounded-full hover:bg-background/50 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
          >
            {open ? (
              <XMarkIcon className="h-5 w-5 text-text" />
            ) : (
              <Bars3Icon className="h-5 w-5 text-text" />
            )}
          </button>

          {/* CTA WhatsApp (desktop) */}
          <a
            href="https://wa.me/5581999999999"
            className="hidden md:inline-flex items-center gap-1 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 shadow-sm hover:bg-neutral-200 transition-colors duration-200"
          >
            <PhoneIcon className="h-4 w-4" />
            Falar no WhatsApp →
          </a>
        </div>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-border/50">
          <nav className="px-4 pt-2 pb-3 space-y-1 sm:px-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActive(link.href);
                  setOpen(false);
                }}
                className="block px-4 py-2.5 rounded-full text-base font-medium text-text hover:bg-background/50"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 pb-4 px-6">
            <a
              href="https://wa.me/5581999999999"
              className="w-full rounded-full btn-primary flex items-center justify-center"
            >
              <span className="mr-2">💬</span> Fale pelo WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}