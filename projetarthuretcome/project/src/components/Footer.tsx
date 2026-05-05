import { Zap, Mail, MapPin, ExternalLink } from 'lucide-react';

type Page = 'home' | 'projects' | 'competitions' | 'about' | 'support';

type Props = {
  onNavigate: (page: Page) => void;
};

export default function Footer({ onNavigate }: Props) {
  return (
    <footer className="bg-slate-900 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center">
                <Zap size={20} className="text-slate-900" />
              </div>
              <div>
                <div className="text-white font-bold text-sm">MakerSpace</div>
                <div className="text-amber-400 text-xs tracking-widest uppercase">Lycée Vauban</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              L'atelier de fabrication numérique du Lycée Vauban au Luxembourg. Un espace pour créer, innover et apprendre.
            </p>
            <div className="mt-4 flex items-center gap-2 text-slate-400 text-sm">
              <MapPin size={14} className="text-amber-500 shrink-0" />
              <span>Lycée Vauban, Luxembourg</span>
            </div>
            <div className="mt-2 flex items-center gap-2 text-slate-400 text-sm">
              <Mail size={14} className="text-amber-500 shrink-0" />
              <span>makerspace@vauban.lu</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Navigation</h3>
            <ul className="space-y-2">
              {[
                { label: 'Accueil', page: 'home' as Page },
                { label: 'Nos Projets', page: 'projects' as Page },
                { label: 'Nos Concours', page: 'competitions' as Page },
                { label: 'Qui sommes-nous', page: 'about' as Page },
                { label: 'Nous soutenir', page: 'support' as Page },
              ].map(({ label, page }) => (
                <li key={page}>
                  <button
                    onClick={() => onNavigate(page)}
                    className="text-slate-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support CTA */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Soutenir le projet</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Votre soutien nous permet d'acheter du matériel, financer nos projets et participer à des concours internationaux.
            </p>
            <button
              onClick={() => onNavigate('support')}
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold text-sm rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/30"
            >
              <ExternalLink size={15} />
              Nous soutenir
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">
            &copy; {new Date().getFullYear()} MakerSpace Lycée Vauban &mdash; Luxembourg
          </p>
          <p className="text-slate-600 text-xs">
            Fait avec passion par les élèves makers
          </p>
        </div>
      </div>
    </footer>
  );
}
