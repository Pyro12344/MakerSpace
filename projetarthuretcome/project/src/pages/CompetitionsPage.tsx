import { useEffect, useState } from 'react';
import { Trophy, Calendar, Medal } from 'lucide-react';
import { supabase, type Competition } from '../lib/supabase';

const awardColors: Record<string, string> = {
  Or: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  Argent: 'text-slate-300 bg-slate-500/10 border-slate-400/30',
  Bronze: 'text-amber-700 bg-amber-900/20 border-amber-700/30',
  'Mention spéciale': 'text-blue-400 bg-blue-500/10 border-blue-500/30',
};

function formatDate(iso: string | null) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
}

export default function CompetitionsPage() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('competitions')
      .select('*')
      .order('date_start', { ascending: false })
      .then(({ data }) => {
        if (data) setCompetitions(data);
        setLoading(false);
      });
  }, []);

  const totalGold = competitions.filter(c => c.award === 'Or').length;
  const totalSilver = competitions.filter(c => c.award === 'Argent').length;

  return (
    <div className="min-h-screen bg-slate-900 pt-16">
      {/* Header */}
      <div className="bg-slate-800/60 border-b border-white/10 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Nos Concours</h1>
          <p className="text-slate-400 text-xl max-w-2xl">
            Le MakerSpace Vauban participe à des compétitions nationales et internationales pour showcaser nos créations.
          </p>
          <div className="flex gap-6 mt-8">
            <div className="text-center">
              <div className="text-3xl font-black text-amber-400">{competitions.length}</div>
              <div className="text-slate-400 text-sm">Concours</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-amber-400">{totalGold}</div>
              <div className="text-slate-400 text-sm">Médailles d'or</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-slate-300">{totalSilver}</div>
              <div className="text-slate-400 text-sm">Médailles d'argent</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {loading ? (
          <div className="grid gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-slate-800 rounded-2xl h-40 animate-pulse" />
            ))}
          </div>
        ) : competitions.length === 0 ? (
          <div className="text-center py-20 text-slate-500">Aucun concours pour l'instant.</div>
        ) : (
          <div className="grid gap-6">
            {competitions.map((comp, i) => (
              <CompetitionCard key={comp.id} competition={comp} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CompetitionCard({ competition: comp, index }: { competition: Competition; index: number }) {
  const awardStyle = awardColors[comp.award] ?? 'text-slate-300 bg-slate-700 border-slate-600';

  return (
    <div className="group bg-slate-800 border border-white/10 rounded-2xl overflow-hidden hover:border-amber-500/30 transition-all duration-300 flex flex-col md:flex-row">
      {/* Image */}
      <div className="md:w-56 h-44 md:h-auto shrink-0 relative overflow-hidden">
        {comp.image_url ? (
          <img
            src={comp.image_url}
            alt={comp.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-slate-700 flex items-center justify-center">
            <Trophy size={40} className="text-slate-500" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-800/40 hidden md:block" />
        <div className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
          <span className="text-amber-400 font-black text-sm">#{index + 1}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {comp.award && (
              <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${awardStyle}`}>
                <Medal size={12} />
                {comp.award}
              </span>
            )}
            {comp.result && (
              <span className="text-xs text-slate-400 bg-slate-700 px-3 py-1 rounded-full border border-white/10">
                {comp.result}
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
            {comp.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">{comp.description}</p>
        </div>

        {comp.date_start && (
          <div className="flex items-center gap-2 mt-4 text-slate-500 text-xs">
            <Calendar size={13} className="text-amber-500" />
            {formatDate(comp.date_start)}
            {comp.date_end && comp.date_end !== comp.date_start && (
              <span> – {formatDate(comp.date_end)}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
