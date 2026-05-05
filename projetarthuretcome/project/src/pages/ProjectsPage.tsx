import { useEffect, useState } from 'react';
import { Heart, Search, Filter } from 'lucide-react';
import { supabase, getSessionId, type Project } from '../lib/supabase';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [loading, setLoading] = useState(true);

  const sessionId = getSessionId();

  useEffect(() => {
    loadProjects();
    loadLikes();
  }, []);

  async function loadProjects() {
    setLoading(true);
    const { data } = await supabase
      .from('projects')
      .select('*')
      .order('likes_count', { ascending: false });
    if (data) setProjects(data);
    setLoading(false);
  }

  async function loadLikes() {
    const { data } = await supabase
      .from('project_likes')
      .select('project_id')
      .eq('session_id', sessionId);
    if (data) setLikedIds(new Set(data.map(l => l.project_id)));
  }

  async function toggleLike(projectId: string) {
    const liked = likedIds.has(projectId);
    const newLikedIds = new Set(likedIds);

    if (liked) {
      newLikedIds.delete(projectId);
      setLikedIds(newLikedIds);
      setProjects(prev => prev.map(p => p.id === projectId ? { ...p, likes_count: p.likes_count - 1 } : p));
      await supabase
        .from('project_likes')
        .delete()
        .eq('project_id', projectId)
        .eq('session_id', sessionId);
    } else {
      newLikedIds.add(projectId);
      setLikedIds(newLikedIds);
      setProjects(prev => prev.map(p => p.id === projectId ? { ...p, likes_count: p.likes_count + 1 } : p));
      await supabase
        .from('project_likes')
        .insert({ project_id: projectId, session_id: sessionId });
    }
  }

  const categories = [...new Set(projects.map(p => p.category).filter(Boolean))];

  const filtered = projects
    .filter(p => !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()))
    .filter(p => !filterCategory || p.category === filterCategory);

  const topProject = filtered[0];

  return (
    <div className="min-h-screen bg-slate-900 pt-16">
      {/* Header */}
      <div className="bg-slate-800/60 border-b border-white/10 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Nos Projets</h1>
          <p className="text-slate-400 text-xl max-w-2xl">
            Découvre les créations du MakerSpace. Vote pour tes projets préférés — le plus voté devient le <strong className="text-amber-400">Projet du Moment</strong> sur la page d'accueil.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher un projet..."
              className="w-full bg-slate-800 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-500/50 transition-colors"
            />
          </div>
          <div className="relative">
            <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select
              value={filterCategory}
              onChange={e => setFilterCategory(e.target.value)}
              className="bg-slate-800 border border-white/10 rounded-xl pl-10 pr-8 py-2.5 text-slate-300 text-sm focus:outline-none focus:border-amber-500/50 appearance-none cursor-pointer"
            >
              <option value="">Toutes catégories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-slate-800 rounded-2xl h-72 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-500">Aucun projet trouvé.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                liked={likedIds.has(project.id)}
                onLike={() => toggleLike(project.id)}
                isTop={i === 0 && !search && !filterCategory}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  liked,
  onLike,
  isTop,
}: {
  project: Project;
  liked: boolean;
  onLike: () => void;
  isTop: boolean;
}) {
  return (
    <div className={`group bg-slate-800 border rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300 ${isTop ? 'border-amber-500/50 shadow-lg shadow-amber-500/10' : 'border-white/10 hover:border-amber-500/30'}`}>
      {isTop && (
        <div className="bg-amber-500 text-slate-900 text-xs font-bold px-3 py-1.5 text-center tracking-wide uppercase">
          Projet du moment
        </div>
      )}

      <div className="relative h-48 overflow-hidden">
        {project.image_url ? (
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-slate-700 flex items-center justify-center text-slate-500 text-sm">
            Pas d'image
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-800/80 to-transparent" />
        {project.category && (
          <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-slate-300 text-xs font-medium px-2.5 py-1 rounded-full border border-white/10">
            {project.category}
          </span>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-bold text-white text-lg mb-2 group-hover:text-amber-300 transition-colors leading-tight">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        <div className="flex items-center justify-between">
          <button
            onClick={onLike}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              liked
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-slate-700 text-slate-300 border border-white/10 hover:bg-amber-500/10 hover:text-amber-400 hover:border-amber-500/30'
            }`}
          >
            <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
            {project.likes_count}
          </button>
          <span className="text-slate-600 text-xs">
            {new Date(project.created_at).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
          </span>
        </div>
      </div>
    </div>
  );
}
