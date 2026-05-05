import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

type Page = 'home' | 'projects' | 'competitions' | 'about' | 'support';

type Props = {
  currentPage: Page;
  onNavigate: (page: Page) => void;
};

const navItems: { label: string; page: Page }[] = [
  { label: 'Accueil', page: 'home' },
  { label: 'Nos Projets', page: 'projects' },
  { label: 'Nos Concours', page: 'competitions' },
  { label: 'Qui sommes-nous', page: 'about' },
];

export default function Header({ currentPage, onNavigate }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHome = currentPage === 'home';
  const transparent = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        transparent
          ? 'bg-transparent'
          : 'bg-slate-900/95 backdrop-blur-md shadow-lg shadow-black/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => { onNavigate('home'); setMenuOpen(false); }}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center group-hover:bg-amber-400 transition-colors">
              <Zap size={18} className="text-slate-900" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-sm tracking-wide">MakerSpace</span>
              <span className="text-amber-400 text-xs font-medium tracking-widest uppercase">Lycée Vauban</span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(({ label, page }) => (
              <button
                key={page}
                onClick={() => onNavigate(page)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === page
                    ? 'text-amber-400 bg-amber-400/10'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => onNavigate('support')}
              className="ml-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold text-sm rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/30 hover:-translate-y-0.5"
            >
              Nous soutenir
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-white hover:text-amber-400 transition-colors"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-white/10 mt-2 pt-4">
            {navItems.map(({ label, page }) => (
              <button
                key={page}
                onClick={() => { onNavigate(page); setMenuOpen(false); }}
                className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors mb-1 ${
                  currentPage === page
                    ? 'text-amber-400 bg-amber-400/10'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => { onNavigate('support'); setMenuOpen(false); }}
              className="block w-full mt-2 px-4 py-3 bg-amber-500 text-slate-900 font-semibold text-sm rounded-lg text-center"
            >
              Nous soutenir
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
