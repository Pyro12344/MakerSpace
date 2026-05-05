import { useEffect, useState } from 'react';
import { Heart, ArrowRight, Zap } from 'lucide-react';
import { supabase, type Project } from '../lib/supabase';

type Props = {
  onNavigate?: () => void;
};

export default function FeaturedProject({ onNavigate }: Props) {
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    supabase
      .from('projects')
      .select('*')
      .order('likes_count', { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => { if (data) setProject(data); });
  }, []);

  if (!project) return null;

  return (
    <section className="bg-slate-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <div className="flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 rounded-full px-4 py-1.5">
            <Zap size={14} className="text-amber-400" />
            <span className="text-amber-300 text-xs font-bold tracking-widest uppercase">Projet du moment</span>
          </div>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden aspect-video lg:aspect-auto lg:h-[420px] group">
            {project.image_url ? (
              <img
                src={project.image_url}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full bg-slate-700 flex items-center justify-center">
                <Zap size={64} className="text-slate-500" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-amber-500/90 backdrop-blur-sm text-slate-900 font-bold text-sm px-3 py-1.5 rounded-full">
              <Heart size={14} fill="currentColor" />
              {project.likes_count} likes
            </div>
          </div>

          {/* Text */}
          <div>
            <div className="inline-block bg-slate-800 border border-white/10 text-slate-300 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              {project.category}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 leading-tight">
              {project.title}
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">{project.description}</p>

            <div className="flex flex-wrap gap-3">
              {onNavigate && (
                <button
                  onClick={onNavigate}
                  className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-amber-500/30 hover:-translate-y-0.5"
                >
                  Voir tous les projets
                  <ArrowRight size={16} />
                </button>
              )}
            </div>

            <div className="mt-6 flex items-center gap-2 text-slate-500 text-sm">
              <Heart size={14} className="text-amber-500" />
              <span>Ce projet a été voté <strong className="text-amber-400">#{1}</strong> par la communauté</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
