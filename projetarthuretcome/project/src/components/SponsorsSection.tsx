import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { supabase, type Sponsor } from '../lib/supabase';

const tierLabels: Record<string, { label: string; color: string }> = {
  gold: { label: 'Partenaire Or', color: 'text-amber-400' },
  silver: { label: 'Partenaire Argent', color: 'text-slate-300' },
  bronze: { label: 'Partenaire Bronze', color: 'text-amber-700' },
};

export default function SponsorsSection() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);

  useEffect(() => {
    supabase
      .from('sponsors')
      .select('*')
      .order('tier')
      .then(({ data }) => { if (data) setSponsors(data); });
  }, []);

  const gold = sponsors.filter(s => s.tier === 'gold');
  const silver = sponsors.filter(s => s.tier === 'silver');
  const bronze = sponsors.filter(s => s.tier === 'bronze');

  return (
    <section className="bg-slate-800/40 py-20 px-4 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Nos partenaires</h2>
          <p className="text-slate-400 text-lg">Ils nous font confiance et soutiennent notre démarche</p>
        </div>

        {gold.length > 0 && (
          <div className="mb-10">
            <div className="text-center mb-5">
              <span className="text-amber-400 text-xs font-bold tracking-widest uppercase border border-amber-500/30 px-3 py-1 rounded-full">
                Partenaires Or
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {gold.map(s => <SponsorCard key={s.id} sponsor={s} size="large" />)}
            </div>
          </div>
        )}

        {silver.length > 0 && (
          <div className="mb-10">
            <div className="text-center mb-5">
              <span className="text-slate-300 text-xs font-bold tracking-widest uppercase border border-slate-500/30 px-3 py-1 rounded-full">
                Partenaires Argent
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {silver.map(s => <SponsorCard key={s.id} sponsor={s} size="medium" />)}
            </div>
          </div>
        )}

        {bronze.length > 0 && (
          <div>
            <div className="text-center mb-5">
              <span className="text-amber-700 text-xs font-bold tracking-widest uppercase border border-amber-800/30 px-3 py-1 rounded-full">
                Partenaires Bronze
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {bronze.map(s => <SponsorCard key={s.id} sponsor={s} size="small" />)}
            </div>
          </div>
        )}

        {sponsors.length === 0 && (
          <div className="text-center text-slate-500 py-10">Aucun sponsor pour l'instant.</div>
        )}
      </div>
    </section>
  );
}

function SponsorCard({ sponsor, size }: { sponsor: Sponsor; size: 'large' | 'medium' | 'small' }) {
  const sizeClasses = {
    large: 'w-48 h-28',
    medium: 'w-40 h-24',
    small: 'w-32 h-20',
  };

  return (
    <a
      href={sponsor.website_url || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative ${sizeClasses[size]} bg-slate-800 border border-white/10 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10 overflow-hidden`}
    >
      {sponsor.logo_url ? (
        <img
          src={sponsor.logo_url}
          alt={sponsor.name}
          className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity absolute inset-0"
        />
      ) : null}
      <div className="relative z-10 text-center px-2">
        <div className="font-bold text-white text-xs">{sponsor.name}</div>
      </div>
      <ExternalLink size={12} className="absolute top-2 right-2 text-slate-500 group-hover:text-amber-400 transition-colors z-10" />
    </a>
  );
}
