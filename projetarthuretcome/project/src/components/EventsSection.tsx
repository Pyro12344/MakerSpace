import { useEffect, useState } from 'react';
import { Calendar, MapPin, Tag, ArrowRight } from 'lucide-react';
import { supabase, type Event } from '../lib/supabase';

type Props = {
  onNavigate?: () => void;
};

const categoryColors: Record<string, string> = {
  Workshop: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  Hackathon: 'bg-red-500/20 text-red-300 border-red-500/30',
  Sortie: 'bg-green-500/20 text-green-300 border-green-500/30',
  'Événement': 'bg-amber-500/20 text-amber-300 border-amber-500/30',
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function daysUntil(iso: string) {
  const diff = new Date(iso).getTime() - Date.now();
  const days = Math.ceil(diff / 86400000);
  if (days === 0) return 'Aujourd\'hui';
  if (days === 1) return 'Demain';
  if (days < 0) return 'Passé';
  return `Dans ${days} jours`;
}

export default function EventsSection({ onNavigate }: Props) {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    supabase
      .from('events')
      .select('*')
      .gte('event_date', new Date().toISOString())
      .order('event_date', { ascending: true })
      .limit(4)
      .then(({ data }) => { if (data) setEvents(data); });
  }, []);

  return (
    <section className="bg-slate-800/50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">
              Prochains événements
            </h2>
            <p className="text-slate-400 text-lg">Ne manque aucune activité du MakerSpace</p>
          </div>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-12 text-slate-500">Aucun événement à venir pour l'instant.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {events.map((event, i) => (
              <div
                key={event.id}
                className={`group bg-slate-800 border border-white/10 rounded-2xl p-6 hover:border-amber-500/30 transition-all duration-300 hover:-translate-y-0.5 ${i === 0 ? 'md:col-span-2' : ''}`}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${categoryColors[event.category] ?? 'bg-slate-700 text-slate-300 border-slate-600'}`}>
                        <Tag size={11} className="inline mr-1" />
                        {event.category}
                      </span>
                      <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
                        {daysUntil(event.event_date)}
                      </span>
                    </div>
                    <h3 className={`font-bold text-white group-hover:text-amber-300 transition-colors ${i === 0 ? 'text-xl' : 'text-lg'}`}>
                      {event.title}
                    </h3>
                  </div>
                  <div className="text-center bg-amber-500/10 border border-amber-500/20 rounded-xl p-2 min-w-[52px] shrink-0">
                    <div className="text-amber-400 font-black text-lg leading-none">
                      {new Date(event.event_date).getDate()}
                    </div>
                    <div className="text-amber-500/70 text-xs uppercase tracking-wide">
                      {new Date(event.event_date).toLocaleDateString('fr-FR', { month: 'short' })}
                    </div>
                  </div>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-4">{event.description}</p>

                <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-amber-500" />
                    {formatDate(event.event_date)}
                  </span>
                  {event.location && (
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-amber-500" />
                      {event.location}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {onNavigate && (
          <div className="text-center mt-8">
            <button
              onClick={onNavigate}
              className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold text-sm transition-colors group"
            >
              Voir tous les événements
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
