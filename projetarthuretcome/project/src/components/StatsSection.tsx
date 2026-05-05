import { useEffect, useState } from 'react';
import { Wrench, Users, Trophy, Clock, Cpu } from 'lucide-react';
import { supabase, type Stat } from '../lib/supabase';

const iconMap: Record<string, React.ReactNode> = {
  wrench: <Wrench size={28} />,
  users: <Users size={28} />,
  trophy: <Trophy size={28} />,
  clock: <Clock size={28} />,
  cpu: <Cpu size={28} />,
};

export default function StatsSection() {
  const [stats, setStats] = useState<Stat[]>([]);

  useEffect(() => {
    supabase
      .from('stats')
      .select('*')
      .order('sort_order')
      .then(({ data }) => { if (data) setStats(data); });
  }, []);

  return (
    <section className="bg-slate-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Le MakerSpace en chiffres
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Des années d'innovation et de créativité au service des élèves
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.id}
              className="group relative bg-slate-800/60 border border-white/10 rounded-2xl p-6 text-center hover:border-amber-500/40 hover:bg-slate-800 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-amber-500/10 text-amber-400 mb-4 group-hover:bg-amber-500/20 transition-colors">
                {iconMap[stat.icon] ?? <Wrench size={28} />}
              </div>
              <div className="text-3xl sm:text-4xl font-black text-white mb-1 tabular-nums">
                {stat.value}
              </div>
              <div className="text-slate-400 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
