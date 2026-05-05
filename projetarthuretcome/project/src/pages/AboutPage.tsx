import { useEffect, useState } from 'react';
import { Users, Wrench, Heart, Lightbulb } from 'lucide-react';
import { supabase, type MakerwallMember } from '../lib/supabase';

const values = [
  {
    icon: <Lightbulb size={24} />,
    title: 'Innovation',
    desc: 'Nous encourageons les idées nouvelles et les approches créatives pour résoudre des problèmes réels.',
  },
  {
    icon: <Users size={24} />,
    title: 'Collaboration',
    desc: 'Le MakerSpace est un espace de partage et d\'entraide entre élèves de tous niveaux.',
  },
  {
    icon: <Wrench size={24} />,
    title: 'Apprentissage pratique',
    desc: 'On apprend en faisant. Chaque projet est une opportunité d\'acquérir de nouvelles compétences.',
  },
  {
    icon: <Heart size={24} />,
    title: 'Passion',
    desc: 'La passion pour la technologie et la création est au cœur de tout ce que nous faisons.',
  },
];

export default function AboutPage() {
  const [members, setMembers] = useState<MakerwallMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('makerwall_members')
      .select('*')
      .order('year_joined', { ascending: true })
      .then(({ data }) => {
        if (data) setMembers(data);
        setLoading(false);
      });
  }, []);

  const byYear = members.reduce<Record<number, MakerwallMember[]>>((acc, m) => {
    if (!acc[m.year_joined]) acc[m.year_joined] = [];
    acc[m.year_joined].push(m);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-slate-900 pt-16">
      {/* Hero */}
      <div className="bg-slate-800/60 border-b border-white/10 py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">
              Qui sommes-nous ?
            </h1>
            <p className="text-slate-300 text-xl leading-relaxed mb-6">
              Le MakerSpace du Lycée Vauban est un atelier de fabrication numérique fondé par des élèves passionnés en 2021. Nous mettons à disposition impression 3D, découpe laser, électronique et robotique pour concrétiser des idées.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Ouvert à tous les élèves du lycée, le MakerSpace est un lieu de découverte, d'expérimentation et de dépassement de soi. Nos membres ont réalisé plus de 47 projets et remporté des prix à l'échelle nationale et européenne.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="MakerSpace"
              className="rounded-2xl object-cover w-full h-72 lg:h-96"
            />
            <div className="absolute -bottom-4 -right-4 bg-amber-500 text-slate-900 font-black text-4xl px-6 py-4 rounded-2xl shadow-xl">
              2021
            </div>
          </div>
        </div>
      </div>

      {/* Valeurs */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-black text-white mb-10 text-center">Nos valeurs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(v => (
              <div key={v.title} className="group bg-slate-800 border border-white/10 rounded-2xl p-6 hover:border-amber-500/30 transition-all hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-4 group-hover:bg-amber-500/20 transition-colors">
                  {v.icon}
                </div>
                <h3 className="font-bold text-white mb-2">{v.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Équipements */}
      <section className="bg-slate-800/40 py-20 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-black text-white mb-4 text-center">Nos équipements</h2>
          <p className="text-slate-400 text-center mb-10 max-w-xl mx-auto">Un atelier doté d'équipements professionnels</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'Imprimante 3D', count: '3', icon: '🖨️' },
              { name: 'Découpe laser', count: '1', icon: '⚡' },
              { name: 'Fraiseuse CNC', count: '1', icon: '🔧' },
              { name: 'Stations Arduino', count: '20', icon: '🔌' },
              { name: 'Postes soudure', count: '8', icon: '🔥' },
              { name: 'Oscilloscopes', count: '4', icon: '📡' },
            ].map(eq => (
              <div key={eq.name} className="bg-slate-800 border border-white/10 rounded-xl p-4 text-center hover:border-amber-500/30 transition-colors">
                <div className="text-2xl mb-2">{eq.icon}</div>
                <div className="text-xl font-black text-amber-400 mb-1">{eq.count}</div>
                <div className="text-slate-400 text-xs">{eq.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MakerWall */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-4">
              <Users size={14} className="text-amber-400" />
              <span className="text-amber-300 text-xs font-bold tracking-widest uppercase">MakerWall</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Le mur des makers</h2>
            <p className="text-slate-400 text-lg">Tous les élèves qui ont contribué au MakerSpace Vauban</p>
          </div>

          {loading ? (
            <div className="flex flex-wrap gap-3 justify-center">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="w-32 h-20 bg-slate-800 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div>
              {Object.entries(byYear)
                .sort(([a], [b]) => Number(b) - Number(a))
                .map(([year, yearMembers]) => (
                  <div key={year} className="mb-10">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="text-amber-400 font-black text-lg">Promo {year}</div>
                      <div className="h-px flex-1 bg-white/10" />
                      <div className="text-slate-500 text-sm">{yearMembers.length} membre{yearMembers.length > 1 ? 's' : ''}</div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {yearMembers.map(member => (
                        <MemberBadge key={member.id} member={member} />
                      ))}
                    </div>
                  </div>
                ))
              }
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function MemberBadge({ member }: { member: MakerwallMember }) {
  const initials = member.full_name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="group flex items-center gap-2.5 bg-slate-800 border border-white/10 rounded-xl px-3 py-2.5 hover:border-amber-500/30 transition-all hover:-translate-y-0.5 cursor-default">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
        style={{ backgroundColor: member.avatar_color }}
      >
        {initials}
      </div>
      <div>
        <div className="text-white text-sm font-semibold leading-none">{member.full_name}</div>
        <div className="text-slate-500 text-xs mt-0.5">{member.role}</div>
      </div>
    </div>
  );
}
