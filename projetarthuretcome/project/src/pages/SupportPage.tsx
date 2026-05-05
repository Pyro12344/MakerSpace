import { Heart, Package, Cpu, Zap, Mail, CheckCircle } from 'lucide-react';

const tiers = [
  {
    name: 'Supporter',
    amount: '10€',
    color: 'border-slate-600',
    badge: 'text-slate-300',
    icon: <Heart size={22} />,
    perks: [
      'Votre nom sur le MakerWall digital',
      'Accès aux newsletters du MakerSpace',
      'Remerciements publics',
    ],
  },
  {
    name: 'Partenaire',
    amount: '50€',
    color: 'border-amber-500/60',
    badge: 'text-amber-400',
    icon: <Package size={22} />,
    featured: true,
    perks: [
      'Tout du niveau Supporter',
      'Votre logo sur les supports print',
      'Invitation aux événements portes ouvertes',
      'Rapport d\'activité annuel',
    ],
  },
  {
    name: 'Sponsor',
    amount: '200€+',
    color: 'border-slate-600',
    badge: 'text-slate-300',
    icon: <Cpu size={22} />,
    perks: [
      'Tout du niveau Partenaire',
      'Votre logo sur le site web',
      'Présence au hackathon annuel',
      'Rencontres exclusives avec les élèves',
      'Co-branding sur nos projets',
    ],
  },
];

const needs = [
  { icon: '🖨️', item: 'Filament PLA/ABS', qty: '20 kg/an', cost: '400€' },
  { icon: '⚡', item: 'Composants électroniques', qty: 'Annuel', cost: '300€' },
  { icon: '🔧', item: 'Outillage atelier', qty: 'Ponctuel', cost: '200€' },
  { icon: '🎓', item: 'Formation enseignants', qty: '1 session/an', cost: '500€' },
  { icon: '🏆', item: 'Inscriptions concours', qty: '4/an', cost: '600€' },
  { icon: '🔌', item: 'Renouvellement matériel', qty: 'Biennal', cost: '1 500€' },
];

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-slate-900 pt-16">
      {/* Hero */}
      <div className="relative bg-slate-800/60 border-b border-white/10 py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 rounded-full px-4 py-1.5 mb-6">
            <Zap size={14} className="text-amber-400" />
            <span className="text-amber-300 text-xs font-bold tracking-widest uppercase">Soutenez l'innovation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">
            Aidez-nous à construire<br />
            <span className="text-amber-400">l'avenir</span>
          </h1>
          <p className="text-slate-300 text-xl leading-relaxed max-w-2xl mx-auto">
            Le MakerSpace Vauban est financé par des dons et partenariats. Votre soutien nous permet d'acquérir du matériel, participer à des concours et former les prochains innovateurs.
          </p>
        </div>
      </div>

      {/* Tiers */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-white mb-3 text-center">Niveaux de soutien</h2>
          <p className="text-slate-400 text-center mb-12">Choisissez votre engagement selon vos possibilités</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map(tier => (
              <div
                key={tier.name}
                className={`relative bg-slate-800 border-2 rounded-2xl p-6 flex flex-col transition-all hover:-translate-y-1 ${tier.color} ${tier.featured ? 'shadow-xl shadow-amber-500/10' : ''}`}
              >
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                    Recommandé
                  </div>
                )}

                <div className={`w-12 h-12 rounded-xl ${tier.featured ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-700 text-slate-400'} flex items-center justify-center mb-4`}>
                  {tier.icon}
                </div>

                <div className={`text-sm font-semibold mb-1 ${tier.badge}`}>{tier.name}</div>
                <div className="text-3xl font-black text-white mb-5">{tier.amount}</div>

                <ul className="space-y-2.5 flex-1 mb-6">
                  {tier.perks.map(perk => (
                    <li key={perk} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle size={15} className="text-amber-500 shrink-0 mt-0.5" />
                      {perk}
                    </li>
                  ))}
                </ul>

                <a
                  href="mailto:makerspace@vauban.lu?subject=Soutien MakerSpace Vauban"
                  className={`block text-center py-2.5 rounded-xl font-semibold text-sm transition-all ${
                    tier.featured
                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-900 hover:shadow-lg hover:shadow-amber-500/30'
                      : 'bg-slate-700 hover:bg-slate-600 text-white border border-white/10'
                  }`}
                >
                  Nous contacter
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Besoins */}
      <section className="bg-slate-800/40 py-20 px-4 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-white mb-3 text-center">Nos besoins concrets</h2>
          <p className="text-slate-400 text-center mb-10">Où va votre contribution ?</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {needs.map(n => (
              <div key={n.item} className="bg-slate-800 border border-white/10 rounded-xl p-5 flex items-start gap-4 hover:border-amber-500/30 transition-colors">
                <span className="text-2xl shrink-0">{n.icon}</span>
                <div className="flex-1">
                  <div className="font-semibold text-white text-sm mb-0.5">{n.item}</div>
                  <div className="text-slate-500 text-xs mb-2">{n.qty}</div>
                  <div className="text-amber-400 font-bold text-sm">{n.cost}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-6">
            <Mail size={28} className="text-amber-400" />
          </div>
          <h2 className="text-3xl font-black text-white mb-4">Prenons contact</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">
            Vous souhaitez soutenir le MakerSpace Vauban ou devenir partenaire ? Contactez-nous directement, nous vous répondrons dans les meilleurs délais.
          </p>
          <a
            href="mailto:makerspace@vauban.lu?subject=Partenariat MakerSpace Vauban"
            className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-xl transition-all hover:shadow-lg hover:shadow-amber-500/30 hover:-translate-y-0.5"
          >
            <Mail size={18} />
            makerspace@vauban.lu
          </a>
          <div className="mt-6 text-slate-600 text-sm">
            Ou passez directement au MakerSpace au Lycée Vauban, Luxembourg
          </div>
        </div>
      </section>
    </div>
  );
}
